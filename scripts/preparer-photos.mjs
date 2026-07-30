/**
 * Télécharge les photos sources (Pexels, licence libre) et les prépare.
 *
 *   node scripts/preparer-photos.mjs
 *
 * Les fichiers produits sont commités : le build ne dépend jamais du réseau.
 * Ce script sert à les régénérer à l'identique.
 *
 * L'export est statique (`images.unoptimized`) : aucune optimisation à la
 * volée, les dimensions finales sont décidées ici une bonne fois.
 *
 * ── Le parti pris et ses conséquences ────────────────────────────────────
 *
 * Sur ce site, la photographie est la substance : chaque plan est une image
 * dont on doit pouvoir nommer le sujet. Toutes les photos sont donc dans le
 * cas de « l'image qu'on doit reconnaître » — pas de duotone, pas de
 * bichromie, seulement une désaturation légère et un rapprochement de la
 * palette. Ce qui, ailleurs, serait le traitement maison tuerait ici le
 * projet.
 *
 * Le texte, lui, doit rester lisible par-dessus. La protection n'est pas un
 * voile plein cadre posé en CSS (il éteindrait la photo sur toute sa
 * surface) : c'est une bande basse cuite dans le fichier, à l'endroit exact
 * où le titre se pose, et mesurée ici même.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

/** Argile sombre : le fond du site, et la couleur du voile bas. */
const ARGILE = '#241C18'

/** Terre : l'accent. Un souffle en lumière douce suffit à rapprocher les photos. */
const TERRE = '#D98E5A'

/** Encre claire : la seule couleur de texte autorisée par-dessus une photo. */
const ENCRE = '#F4EAE0'

/**
 * Plafond de luminance de la bande de titre, en valeur de canal.
 *
 * Le site est de l'encre claire sur de l'argile : c'est le pixel le plus
 * CLAIR qui décide, donc un plafond — l'exact miroir du plancher que
 * demanderait un site d'encre sombre sur papier.
 *
 * Il est posé par `composite` en `darken` contre un gris plat : chaque canal
 * prend le minimum des deux, donc seuls les pixels au-dessus du seuil sont
 * touchés et tous les autres sortent au pixel près. Une compression de plage
 * écraserait l'image entière et la rendrait informe.
 *
 * 100 donnerait exactement 5,0:1 avec l'encre. Le seuil est posé plus bas
 * parce que la compression JPEG déborde au-dessus du seuil autour des
 * contours, et c'est ce débordement, pas la consigne, que mesure le contrôle
 * plus bas. Le débordement a été mesuré et non estimé : à 92 (luminance
 * visée 0,107) le pire pixel sortait à 0,130 sur les deux photos les plus
 * texturées — 0,023 de rab, soit un demi-point de ratio. 86 vise 0,093 et
 * laisse la marge nécessaire.
 */
const PLAFOND = 86

/** Plancher du plafond : en dessous, la bande n'est plus une image. */
const PLAFOND_MIN = 62

/**
 * La bande de titre, en fractions de la hauteur.
 *
 * `fondu` est l'intervalle où la protection monte ; au-delà elle reste
 * pleine. `mesure` est la première ligne où un titre peut se poser, donc la
 * première ligne contrôlée. Les trois valeurs vont ensemble : faire monter
 * la protection au-delà de `mesure` revient à contrôler des lignes qui ne
 * sont pas encore protégées, et le contrôle passe alors pour une erreur de
 * plafond alors que c'est la rampe qui est en retard.
 */
const BANDE = { fondu: [0.32, 0.62], mesure: 0.64, opacite: 0.62 }

/** Avancée de la protection à la ligne `y`, de 0 à 1. */
const avanceeBande = (y, hauteur) => {
  const [debut, fin] = BANDE.fondu
  const t = (y / (hauteur - 1) - debut) / (fin - debut)
  return Math.min(1, Math.max(0, t))
}

/**
 * Bande de tête, pour les seules photos qui ouvrent une page.
 *
 * L'en-tête du site ne colle pas au défilement : sur un site plein cadre,
 * une barre opaque permanente contredit le parti pris, et un fond translucide
 * au-dessus d'une photo est exactement le `backdrop-filter` qu'on s'interdit.
 * L'en-tête ne survole donc qu'un seul plan par page — celui du haut — et sa
 * protection se cuit dans ce fichier-là, comme celle du titre.
 */
const TETE = { plein: 0.11, fin: 0.46, mesure: 0.11, opacite: 0.62 }

/**
 * Adoucissement à dérivée nulle aux deux bouts.
 *
 * Élever la rampe au carré ne suffit pas : sur une rampe descendante, le
 * carré concentre la chute au départ et laisse une arête franche — bien
 * visible dès que la photo n'a pas de matière à cet endroit (un ciel de
 * brume, un mur uni). C'est ce qui trahit un voile posé : ce n'est pas son
 * opacité, c'est le pli de sa courbe.
 */
const adoucir = (t) => t * t * (3 - 2 * t)

/**
 * Comme la bande basse, et pour la même raison : un plateau d'abord, le
 * fondu ensuite. Une rampe qui commence à décroître dès la première ligne
 * laisse la zone mesurée à découvert sur presque toute sa hauteur — et le
 * contrôle accuse alors le plafond d'un défaut qui vient de la rampe.
 */
const avanceeTete = (y, hauteur) => {
  const f = y / (hauteur - 1)
  if (f <= TETE.plein) return 1
  return Math.min(1, Math.max(0, 1 - (f - TETE.plein) / (TETE.fin - TETE.plein)))
}

/**
 * Douze emplacements, douze photographies, aucune répétition.
 *
 * Chacune a été regardée en entier avant d'être retenue. Le piège du
 * secteur, ce sont les étiquettes : une contre-étiquette lisible et le mock
 * emprunte la caution d'un producteur réel. Les visages en sont l'autre :
 * ici les mains travaillent seules.
 *
 * `recadrage` est exprimé en fractions et non en pixels : le script survit à
 * un changement de résolution à la source.
 */
const PHOTOS = [
  {
    nom: 'vallee-brumeuse',
    tete: true,
    id: 9930149,
    page: 'https://www.pexels.com/photo/fog-rolling-through-valley-in-mountains-9930149/',
    usage: 'accueil — plan 1, l’arrivée',
    sujet: 'Une vallée de pâtures cloisonnées de murets de pierre, une grange isolée, la brume qui descend sur les reliefs',
    // La source est en portrait : on garde la bande médiane, celle qui porte
    // la grange et les murets. Le ciel blanc du haut ne raconte rien et
    // coûterait tout le budget de contraste.
    recadrage: { haut: 0.42, hauteur: 0.5 },
    saturation: 0.74,
    // 1,14 saturait un éclat spéculaire à 255 ; le ringing JPEG le relevait
    // ensuite au-dessus du plafond — un seul pixel sur 420 000, et le pire
    // pixel est le pire pixel.
    brillance: 1.06,
  },
  {
    nom: 'table-dressee',
    id: 27796158,
    page: 'https://www.pexels.com/photo/a-wooden-table-with-a-bowl-of-fruit-and-a-glass-of-wine-27796158/',
    usage: 'accueil — plan 2, la table',
    sujet: 'Un couvert dressé sur une table de bois brut devant un mur de chaux écaillé, une bougie, une coupe de fruits',
    recadrage: { haut: 0.26, hauteur: 0.62 },
    saturation: 0.7,
    brillance: 0.94,
  },
  {
    nom: 'feu-de-cuisine',
    id: 19772743,
    page: 'https://www.pexels.com/photo/two-old-rusty-pans-simmering-on-a-rustic-fireplace-of-a-portuguese-rural-kitchen-creating-a-nostalgic-scene-of-traditional-cooking-and-homely-warmth-19772743/',
    usage: 'accueil — plan 3, le feu',
    sujet: 'Deux grandes marmites qui mijotent sur un feu de bois, dans le foyer maçonné d’une cuisine de ferme',
    recadrage: { haut: 0.3, hauteur: 0.64 },
    saturation: 0.78,
    brillance: 0.98,
  },
  {
    nom: 'crete-au-couchant',
    id: 8957786,
    page: 'https://www.pexels.com/photo/orange-clouds-on-a-sunset-sky-over-green-hills-8957786/',
    usage: 'accueil — plan 4, le pays',
    sujet: 'Un versant d’herbe rase au-dessus d’une mer de nuages, le soleil couchant qui allume les crêtes',
    saturation: 0.72,
    brillance: 0.9,
  },
  {
    nom: 'mains-a-la-pate',
    tete: true,
    id: 10791762,
    page: 'https://www.pexels.com/photo/person-kneading-dough-10791762/',
    usage: 'la table — le tour de main',
    sujet: 'Deux mains qui pétrissent une pâte à pain sur une planche de bois farinée',
    saturation: 0.68,
    brillance: 0.9,
  },
  {
    nom: 'cageot-du-potager',
    id: 33438410,
    page: 'https://www.pexels.com/photo/fresh-organic-vegetables-harvest-in-wooden-crate-33438410/',
    usage: 'la table — le potager',
    sujet: 'Un cageot de bois posé à même la terre du potager, rempli de tomates, poivrons et aubergines fraîchement cueillis',
    saturation: 0.66,
    brillance: 0.96,
  },
  {
    nom: 'cave-aux-conserves',
    id: 28896291,
    page: 'https://www.pexels.com/photo/rustic-cellar-with-preserved-jars-of-food-28896291/',
    usage: 'la table — le garde-manger',
    sujet: 'Une cave voûtée en pierre sèche dont les planches portent des rangées de bocaux de conserves',
    saturation: 0.7,
    brillance: 0.94,
  },
  {
    nom: 'miche-de-pain',
    id: 30862328,
    page: 'https://www.pexels.com/photo/freshly-baked-rustic-artisan-loaf-bread-30862328/',
    usage: 'la table — le pain',
    sujet: 'Une miche de pain au levain, croûte fendue, posée sur un plan sombre saupoudré de farine',
    saturation: 0.72,
    brillance: 1.0,
  },
  {
    nom: 'pile-d-assiettes',
    id: 10900768,
    page: 'https://www.pexels.com/photo/pile-of-crockery-10900768/',
    usage: 'la table — le service',
    sujet: 'Une pile d’assiettes de grès tournées à la main, bords irréguliers, rangées dans une niche de bois',
    saturation: 0.66,
    brillance: 0.9,
  },
  {
    nom: 'herbes-coupees',
    tete: true,
    id: 4113927,
    page: 'https://www.pexels.com/photo/photo-of-assorted-herbs-on-wooden-surface-4113927/',
    usage: 'le menu — respiration haute',
    sujet: 'Des herbes fraîches coupées — romarin, aneth, persil, basilic — étalées sur une table de bois sombre',
    recadrage: { haut: 0.32, hauteur: 0.6 },
    saturation: 0.7,
    brillance: 0.92,
  },
  {
    nom: 'assiette-du-soir',
    id: 24245839,
    page: 'https://www.pexels.com/photo/food-on-plate-24245839/',
    usage: 'le menu — respiration basse',
    sujet: 'Une assiette de grès sombre vue du dessus, un pavé pané sur un lit de verdure et une crème claire',
    recadrage: { haut: 0.1, hauteur: 0.64 },
    saturation: 0.74,
    brillance: 1.04,
  },
  {
    nom: 'chemin-du-lieu-dit',
    tete: true,
    id: 31439632,
    page: 'https://www.pexels.com/photo/scenic-rural-path-in-creuse-countryside-31439632/',
    usage: 'réserver — le plan de tête',
    sujet: 'Un chemin de terre à deux ornières qui monte entre des haies vives, arbres encore nus',
    // Sous le ciel : un aplat bleu de six dixièmes de l'image ne dit rien du
    // lieu et pèse lourd au moment de mesurer le pire pixel.
    recadrage: { haut: 0.42, hauteur: 0.58 },
    saturation: 0.68,
    brillance: 0.92,
  },
]

/**
 * Candidates écartées après examen. Elles vivent ici plutôt que dans un
 * commentaire perdu : la prochaine session saura ce qui a déjà été regardé.
 */
const ECARTEES = [
  'une ferme blanche à toit de tuiles rouges, entourée de tentes et de silhouettes — ni le pays, ni le droit à l’image',
  'un couchant sur des collines vertes barré par un horizon marin, avec deux randonneurs sur la crête',
  'une longue table de bois portant quatre bouteilles d’huile aux étiquettes parfaitement lisibles',
  'une salle voûtée avec réfrigérateur américain inox et guirlandes lumineuses — une salle louée, pas une table d’hôtes',
  'des marmites tripodes portant la marque « LEGE » en relief, et le pied d’une personne dans le cadre',
  'une cocotte suspendue dans la neige entre des bouleaux : du bivouac scandinave, pas une cuisine',
  'des cageots imprimés « CLÉMENTINE DE CORSE » et « LES DOMAINES », logos compris',
  'une cuisine de planches avec cagettes plastique rouges et bidons bleus — un autre continent',
  'un mur entier de bouteilles de vin étiquetées derrière les tables',
  'une salle à manger de maison privée, volets à barreaux, une silhouette dans l’embrasure',
  'un bocal « MASON » embossé au premier plan d’une étagère de conserves',
  'une assiette dressée avec, dans le même cadre, le menu d’un autre établissement, prix en dollars',
  'deux miches sur fond blanc, que le plafond de luminance aurait écrasées',
  'des pains de mie industriels sur ardoise — hors registre',
  'une étagère de pin blond et bougies rouges : le registre du meuble en kit',
  'une assiette gastronomique à fleurs comestibles, trop apprêtée pour une table d’hôtes',
  'un chemin bordé d’une haie taillée devant un pavillon de lotissement',
  'une route anglaise avec maison de brique et clocher — le mauvais pays',
]

const chemin = (relatif) => fileURLToPath(new URL(relatif, import.meta.url))

/** Dimensions finales, communes à tous les plans. */
const LARGEUR = 1500
const HAUTEUR = 1000
const QUALITE = 70

/** Plafond de la qualité JPEG : au-delà, le poids ne se justifie plus. */
const QUALITE_MAX = 88

/** Seuil de travail du contraste sur la bande de titre. AA demande 4,5. */
const SEUIL = 5

await mkdir(chemin('../public/images/'), { recursive: true })

/** Aplat RGBA d'une couleur, à une opacité constante. */
const aplat = (couleur, alpha) =>
  sharp({
    create: {
      width: LARGEUR,
      height: HAUTEUR,
      channels: 4,
      background: { ...hexVersRgb(couleur), alpha },
    },
  })
    .png()
    .toBuffer()

/**
 * Voile d'argile en dégradé vertical, transparent en haut, plein en bas.
 *
 * C'est la protection du titre : locale, cuite dans le fichier, et non un
 * voile plein cadre qui éteindrait la photo sur toute sa surface.
 */
async function voileBas() {
  const { r, g, b } = hexVersRgb(ARGILE)
  const pixels = Buffer.alloc(LARGEUR * HAUTEUR * 4)

  for (let y = 0; y < HAUTEUR; y++) {
    // Courbe douce : un dégradé linéaire laisse une arête visible au départ.
    const avancee = adoucir(avanceeBande(y, HAUTEUR))
    const alpha = Math.round(255 * BANDE.opacite * avancee)
    for (let x = 0; x < LARGEUR; x++) {
      const i = (y * LARGEUR + x) * 4
      pixels[i] = r
      pixels[i + 1] = g
      pixels[i + 2] = b
      pixels[i + 3] = alpha
    }
  }

  return sharp(pixels, { raw: { width: LARGEUR, height: HAUTEUR, channels: 4 } })
    .png()
    .toBuffer()
}

/**
 * Rampe de gris pour le plafond de luminance, en `darken`.
 *
 * Blanc en haut (le minimum des deux canaux est alors toujours celui de la
 * photo : elle sort intacte), gris `PLAFOND` sur la bande de titre.
 */
async function rampePlafond(plafond) {
  const pixels = Buffer.alloc(LARGEUR * HAUTEUR * 3)

  for (let y = 0; y < HAUTEUR; y++) {
    const avancee = adoucir(avanceeBande(y, HAUTEUR))
    const niveau = Math.round(255 - (255 - plafond) * avancee)
    for (let x = 0; x < LARGEUR; x++) {
      const i = (y * LARGEUR + x) * 3
      pixels[i] = niveau
      pixels[i + 1] = niveau
      pixels[i + 2] = niveau
    }
  }

  return sharp(pixels, { raw: { width: LARGEUR, height: HAUTEUR, channels: 3 } })
    .png()
    .toBuffer()
}

/** Les deux mêmes couches pour la bande de tête, en dégradé inversé. */
async function voileTete() {
  const { r, g, b } = hexVersRgb(ARGILE)
  const pixels = Buffer.alloc(LARGEUR * HAUTEUR * 4)

  for (let y = 0; y < HAUTEUR; y++) {
    const alpha = Math.round(255 * TETE.opacite * adoucir(avanceeTete(y, HAUTEUR)))
    for (let x = 0; x < LARGEUR; x++) {
      const i = (y * LARGEUR + x) * 4
      pixels[i] = r
      pixels[i + 1] = g
      pixels[i + 2] = b
      pixels[i + 3] = alpha
    }
  }

  return sharp(pixels, { raw: { width: LARGEUR, height: HAUTEUR, channels: 4 } })
    .png()
    .toBuffer()
}

async function rampeTete(plafond) {
  const pixels = Buffer.alloc(LARGEUR * HAUTEUR * 3)

  for (let y = 0; y < HAUTEUR; y++) {
    const niveau = Math.round(255 - (255 - plafond) * adoucir(avanceeTete(y, HAUTEUR)))
    for (let x = 0; x < LARGEUR; x++) {
      const i = (y * LARGEUR + x) * 3
      pixels[i] = niveau
      pixels[i + 1] = niveau
      pixels[i + 2] = niveau
    }
  }

  return sharp(pixels, { raw: { width: LARGEUR, height: HAUTEUR, channels: 3 } })
    .png()
    .toBuffer()
}

const VOILE = await voileBas()
const VOILE_TETE = await voileTete()

/**
 * Les rampes ne dépendent que du plafond : une par valeur, mise en cache.
 * Sans ça, la boucle de rattrapage les recalculerait pixel par pixel.
 */
const rampes = new Map()
const rampesPour = async (plafond) => {
  if (!rampes.has(plafond)) {
    rampes.set(plafond, {
      bande: await rampePlafond(plafond),
      tete: await rampeTete(plafond),
    })
  }
  return rampes.get(plafond)
}

const rapports = []

for (const photo of PHOTOS) {
  const source = `https://images.pexels.com/photos/${photo.id}/pexels-photo-${photo.id}.jpeg`
  const reponse = await fetch(source, { headers: { 'user-agent': 'Mozilla/5.0' } })
  if (!reponse.ok) throw new Error(`${photo.nom} : HTTP ${reponse.status}`)

  const octets = Buffer.from(await reponse.arrayBuffer())

  // Ré-encodage systématique : jamais servir le binaire distant tel quel.
  const entree = sharp(octets)
  const { width, height } = await entree.metadata()

  if (photo.recadrage) {
    const haut = Math.round(height * photo.recadrage.haut)
    entree.extract({
      left: 0,
      top: haut,
      width,
      height: Math.min(height - haut, Math.round(height * photo.recadrage.hauteur)),
    })
  }

  const fichier = chemin(`../public/images/${photo.nom}.jpg`)

  // `tint()` remplace la chrominance et efface les couleurs d'origine : sur
  // un site où la photo doit se reconnaître, c'est exclu. Le rapprochement
  // de la palette passe donc par une désaturation partielle (`modulate`)
  // puis deux couches très légères, l'argile en produit et la terre en
  // lumière douce.
  const cadre = await entree.resize(LARGEUR, HAUTEUR, { fit: 'cover' }).toBuffer()

  const composer = async (plafond) => {
    const rampe = await rampesPour(plafond)
    return sharp(cadre)
      .modulate({ saturation: photo.saturation, brightness: photo.brillance })
      .composite([
        { input: await aplat(ARGILE, 0.16), blend: 'multiply' },
        { input: await aplat(TERRE, 0.2), blend: 'soft-light' },
        { input: VOILE, blend: 'over' },
        ...(photo.tete ? [{ input: VOILE_TETE, blend: 'over' }] : []),
        // En dernier, et seulement en dernier : les plafonds sont la garantie,
        // ils ne doivent rien avoir au-dessus d'eux qui puisse la reprendre.
        { input: rampe.bande, blend: 'darken' },
        ...(photo.tete ? [{ input: rampe.tete, blend: 'darken' }] : []),
      ])
      .png()
      .toBuffer()
  }

  /**
   * Deux leviers, dans cet ordre, parce que le plafond garantit le plateau
   * mais pas la sonnerie.
   *
   * Autour d'une arête très contrastée — une flamme, un éclat sur du métal
   * mouillé — la DCT du JPEG dépasse des deux côtés du seuil. Ce dépassement
   * dépend du contraste local, pas du niveau du plafond : sur le feu,
   * descendre le plafond de 92 à 86 a creusé le plateau sans écrêter la
   * sonnerie d'un centième. Le premier levier est donc la compression, qui
   * produit l'artefact — et on ne monte la qualité que pour l'image
   * concernée, plutôt que d'alourdir les onze autres.
   *
   * Quand la qualité ne suffit plus, c'est que la source elle-même sature :
   * un éclat spéculaire à 255 dans la bande, et le plateau est trop haut
   * pour absorber la sonnerie. Second levier, le plafond, image par image.
   */
  let qualite = QUALITE
  let plafond = PLAFOND
  let traitee = await composer(plafond)
  let mesure
  for (;;) {
    await sharp(traitee).jpeg({ quality: qualite, progressive: true, mozjpeg: true }).toFile(fichier)
    mesure = await mesurerBande(fichier, photo.tete)
    if (Number(mesure.ratio) >= SEUIL) break

    if (qualite < QUALITE_MAX) {
      qualite = Math.min(QUALITE_MAX, qualite + 6)
      continue
    }
    if (plafond <= PLAFOND_MIN) break
    plafond = Math.max(PLAFOND_MIN, plafond - 6)
    traitee = await composer(plafond)
  }

  const stats = await sharp(fichier).stats()
  const moyennes = stats.channels.map((canal) => canal.mean.toFixed(1)).join(' / ')

  // Trois moyennes de canaux identiques voudraient dire que la couleur a été
  // effacée quelque part dans la chaîne.
  const neutre = Math.abs(stats.channels[0].mean - stats.channels[2].mean) < 1
  if (neutre) throw new Error(`${photo.nom} : image neutre, la passe de couleur a sauté`)

  rapports.push({ nom: photo.nom, qualite, plafond, ...mesure })

  console.log(
    `${photo.nom}.jpg — ${LARGEUR}×${HAUTEUR} — q${qualite} — plafond ${plafond} — RVB moyens ${moyennes} — ` +
      `bande de titre : pire pixel ${mesure.pire} → encre ${mesure.ratio}:1`,
  )
}

const pireDuSite = rapports.reduce((a, b) => (Number(a.ratio) < Number(b.ratio) ? a : b))
console.log(`\nPire cas du site : ${pireDuSite.nom} à ${pireDuSite.ratio}:1`)
if (Number(pireDuSite.ratio) < SEUIL) throw new Error('Bande de titre sous le seuil de travail')

/**
 * Contraste de l'encre sur la bande de titre, mesuré sur les pixels du JPEG
 * produit et pas sur une moyenne.
 *
 * Le texte s'affiche à opacité 1 par-dessus la photo, sans aucune couche CSS
 * intermédiaire — c'est tout l'intérêt d'avoir cuit la protection dans le
 * fichier : ce qui est mesuré ici est exactement ce qui sera peint.
 *
 * Sur fond sombre à texte clair, c'est le pixel le plus CLAIR qui décide.
 */
async function mesurerBande(fichier, avecTete) {
  const { data, info } = await sharp(fichier).raw().toBuffer({ resolveWithObject: true })

  const pireDe = (premiere, derniere) => {
    let max = 0
    for (let y = premiere; y < derniere; y++) {
      for (let x = 0; x < info.width; x++) {
        const i = (y * info.width + x) * info.channels
        const l = luminance(data[i], data[i + 1], data[i + 2])
        if (l > max) max = l
      }
    }
    return max
  }

  // La bande utile commence là où la protection est pleine : au-dessus, le
  // titre ne se pose jamais.
  let max = pireDe(Math.round(info.height * BANDE.mesure), info.height)
  if (avecTete) max = Math.max(max, pireDe(0, Math.round(info.height * TETE.mesure)))

  const encre = luminance(...Object.values(hexVersRgb(ENCRE)))
  return { pire: max.toFixed(3), ratio: ((encre + 0.05) / (max + 0.05)).toFixed(2) }
}

function luminance(r, v, b) {
  const canal = (valeur) => {
    const x = valeur / 255
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * canal(r) + 0.7152 * canal(v) + 0.0722 * canal(b)
}

function hexVersRgb(hex) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  }
}

const credits = `# Crédits photo

Les photos viennent de **Pexels** (licence Pexels : usage libre, y compris commercial, sans
attribution obligatoire — vérifiée à la source, sur la page de chaque photo). Elles sont
recadrées et ré-encodées par \`scripts/preparer-photos.mjs\`.

${PHOTOS.map((p) => `- \`${p.nom}.jpg\` — ${p.page}\n  ${p.usage} · ${p.sujet}`).join('\n')}

La table d'hôtes, ses plats, ses producteurs et son lieu-dit sont inventés : ces photos
illustrent une marque fictive et ne représentent aucun établissement réel.

## Ce qui a été écarté

Douze emplacements, douze photographies, aucune répétition. Chaque candidate a été regardée en
entier avant d'être retenue ; ${ECARTEES.length} ont été écartées après examen :

${ECARTEES.map((raison) => `- ${raison}`).join('\n')}

Le piège de ce secteur, ce sont les étiquettes — bouteilles, bocaux, cageots, ardoises de menu.
Une contre-étiquette lisible et le mock emprunte la caution d'un producteur réel. L'autre piège,
ce sont les visages : ici les mains travaillent seules.

## Traitement

Sur ce site la photographie est la substance : toutes les images doivent se reconnaître. Aucun
duotone, donc — seulement une désaturation partielle et deux couches légères qui les rapprochent
de la palette (argile en produit, terre en lumière douce).

Le texte se pose sur une **bande basse** dont le voile et le plafond de luminance sont cuits dans
le fichier, et non posés en CSS : un voile plein cadre éteindrait la photo sur toute sa surface,
et un \`filter\` sur une image de 1500 px la re-rastériserait à chaque frame dès qu'elle bouge.

Le plafond est posé par \`composite\` en \`darken\` contre un gris plat — seuls les pixels
au-dessus du seuil sont touchés, tous les autres sortent au pixel près. Il est réglé un cran en
dessous de la valeur visée : la compression JPEG déborde au-dessus du seuil autour des contours.

Mesure sur les pixels du fichier produit, pire pixel de la bande de titre :

${rapports.map((r) => `- \`${r.nom}.jpg\` — ${r.ratio}:1`).join('\n')}

Pire cas du site : **${pireDuSite.ratio}:1** (\`${pireDuSite.nom}.jpg\`), pour un seuil de travail
fixé à 5:1. Seule l'encre claire (\`--texte\`) est autorisée par-dessus une photo : la terre
(\`--accent\`) demanderait un plafond deux fois plus bas et ne survivrait pas à l'image.
`

await writeFile(chemin('../public/images/CREDITS.md'), credits, 'utf8')
console.log('CREDITS.md écrit')
