# La Ferrandelle — brief

## Point à trancher avant de coder

L'ADN retenu nomme la marque **« La Ferrandaise »**. La ferrandaise est une race bovine
d'Auvergne, et c'est aussi — à ma connaissance — l'enseigne d'un bistrot parisien bien identifié,
dans le même secteur que ce mock. Le cadre du §3 est explicite : jamais le nom d'une entreprise
réelle, a fortiori du même métier.

Je pars donc sur **« La Ferrandelle »** — mot forgé, même racine, même écho auvergnat, aucune
enseigne connue. Tout le reste de l'ADN est inchangé : la race reste dans le récit (le troupeau du
voisin, la viande de la maison), c'est seulement l'enseigne qui change.

Deux replis si le nom ne vous va pas : **« La Chaumeille »**, **« Le Pré Gimel »**.
Et si vous confirmez « La Ferrandaise » malgré tout, c'est une variable à changer, je le fais et
j'avance.

---

## Brief

```
Marque       : La Ferrandelle (table d'hôtes, inventée)
Secteur      : table d'hôtes
Promesse     : donner faim et donner envie de faire la route — on regarde des photographies,
               on lit trois lignes, on réserve
Public       : couples et petites tablées de passage en Auvergne, citadins qui cherchent
               une adresse qu'on ne trouve pas sur les plateformes
Ton          : terrien, chaleureux, sans folklore
Pages        : / · /la-table · /le-menu · /reserver · 404
Signature    : le pli de nappe — les sections se replient et se déplient en perspective
Anti-brief   : voir plus bas
```

## Vérification d'unicité (contre `deja_utilises`)

### Axes bloquants — six valeurs neuves

| Axe                 | Projet 1                | Projet 2                       | Projet 3                             |
| ------------------- | ----------------------- | ------------------------------ | ------------------------------------ |
| Police              | Marcellus / Nunito Sans | Outfit / Newsreader            | **Fraunces / Sora**                  |
| Palette             | art-deco-or             | papier-vert-bouteille          | **argile-terre-olive** (sombre)      |
| Style visuel        | art-deco                | editorial-magazine             | **photographique-plein-cadre**       |
| Layout              | timeline-verticale      | colonnes-lecture-index-lateral | **sequence-sections-pleine-hauteur** |
| Secteur             | domaine viticole        | librairie indépendante         | **table d'hôtes**                    |
| Animation signature | trace-svg               | pile-couvertures               | **pli-de-nappe**                     |

### Axes souples — tous différents du projet 2

| Axe     | Projet 2                  | Projet 3                                                                      |
| ------- | ------------------------- | ----------------------------------------------------------------------------- |
| Forme   | coin-livre (3px)          | **coin-releve** — `border-radius: 18px 0 0 0`, un seul coin, le coin soulevé  |
| Densité | compacte-lecture (88px)   | **plein-cadre** — sections `100svh`, `--section-y: 112px`, mesure de 46ch     |
| Texture | grain-papier              | **toile-tissee** — trame de lin, cantonnée aux surfaces d'argile              |
| Curseur | signet                    | **natif**                                                                     |

**Curseur natif, et c'est un choix.** Tout le site est de la photographie plein cadre. Un curseur
dessiné se promène alors en permanence par-dessus le sujet et lui fait concurrence. Sur ce projet-ci,
la place est prise.

**La texture est cantonnée par construction.** Le projet 2 a payé 0,7 point de ratio à un grain
posé partout. Ici la trame de lin ne touche **que** les plaques et les zones d'argile nue : jamais
une photo, jamais le fond d'un texte posé sur une photo. Le rayon d'action de la texture est
réduit avant même la première mesure, plutôt que corrigé après.

### Effets caractérisants — aucun rejoué

Les 19 déjà consommés sont exclus, sans exception. Je n'ai pas eu besoin d'exercer la permission
de rejouer un effet : les six ci-dessous sortent tous du même geste, et ce geste est neuf.

**Conséquences assumées** (rien n'est remplacé par un ersatz) :

- **pas de rideau d'intro, pas de preloader.** L'arrivée sur la page, c'est le premier plan qui se
  déplie — la signature elle-même, pas un sas devant elle. Bénéfice : toute la famille de pannes
  « overlay plein écran qui ne part pas » disparaît du projet.
- **pas de barre de progression, pas d'index latéral, pas d'en-tête qui se compacte.** Dans une
  séquence de sections pleine hauteur, chaque plan porte son titre en grand : on sait toujours où
  on est. Rien à réintroduire.
- **pas de parallaxe au défilement.** La profondeur vient de la perspective réelle (`translateZ`),
  pas d'un décalage simulé.

## Direction artistique

**Le registre de la direction photo.** Le texte n'est pas illustré par des images : il commente
des images. Chaque plan est une photographie plein cadre qui a un sujet qu'on peut nommer, et le
texte qui l'accompagne tient en une plaque étroite — jamais plus de 46 caractères de mesure, jamais
plus d'une soixantaine de mots. Si un plan demande davantage de texte, c'est qu'il lui faut une
deuxième photo.

**Typographie.** **Fraunces** (variable, axes `SOFT` et `WONK`) porte les titres : un serif un peu
charnu, légèrement de travers, qui a la main d'un bon peintre en lettres plutôt que celle d'une
fonderie. **Sora** (géométrique, ouverte) porte tout le reste — étiquettes, menu, texte courant.
L'écart entre les deux est franc, comme la carte d'une maison où le nom est peint et le menu
tapé à la machine.

**Palette — argile, encre claire, terre, olive.**

| Token        | Valeur    | Rôle                                                  |
| ------------ | --------- | ------------------------------------------------------ |
| `--fond`     | `#241C18` | argile sombre — la table nue, sous la nappe            |
| `--surface`  | `#2F2520` | plaques de texte, encarts, pied de page                |
| `--texte`    | `#F4EAE0` | encre claire                                           |
| `--muted`    | `#B3A398` | légendes, métadonnées, horaires                        |
| `--accent`   | `#D98E5A` | terre — liens, prix, arête de pli, focus               |
| `--accent-2` | `#7E9B7A` | olive — jours de service, mentions de saison, jardin   |
| `--bordure`  | `#3D302A` | filets, séparation des lignes de menu                  |

Contrastes calculés sur `--fond` (L = 0,01397) :

| Paire                   | Ratio       | Verdict                    |
| ----------------------- | ----------- | -------------------------- |
| encre claire / argile   | **13,8:1**  | AAA                        |
| muted / argile          | **6,7:1**   | AA texte normal, avec marge |
| terre / argile          | **6,2:1**   | AA texte normal            |
| olive / argile          | **5,3:1**   | AA texte normal            |

Sur `--surface` : 12,6:1 · 6,1:1 · 5,7:1 · 4,8:1 — tous encore AA.

**`--muted` est volontairement clair** (6,7:1 là où 4,5:1 suffirait). C'est du budget acheté
d'avance : sur un site entièrement composé de texte sur photographie, la marge se consomme en
demi-points sans prévenir, et c'est toujours le gris secondaire qui casse en premier. Le projet 2
l'a appris en fin de course ; ici c'est posé au départ.

**Layout — séquence de sections pleine hauteur, en trois temps.** Chaque plan dispose d'une
réserve de défilement de `215svh` dans laquelle sa scène (`100svh`, pas `vh` : la barre d'URL
mobile) est **épinglée**. Il se déplie, il tient face au lecteur pendant que le contenu entre
élément par élément, puis il se replie et cède la place au suivant.

L'entrée ne prend qu'un quart du palier : le reste — près d'un écran de défilement — est du temps
de lecture pur, tout affiché, rien qui bouge. C'est ce rapport, et non la durée de l'entrée, qui
règle l'impression de lenteur.

**Le premier plan d'une page échappe à l'entrée échelonnée.** Il est déjà à plat quand on arrive :
il n'y a pas de pli à attendre, donc rien qui justifie de faire attendre le texte. On lit dès le
premier pixel.

Toujours pas de `scroll-snap`, et surtout aucune capture de la molette : on ne retient pas le
défilement, on ne détourne pas le clavier, la barre de défilement reste franche. C'est le
**contenu** qui tient en place pendant que la page défile — la seule façon d'obtenir cet arrêt
sans enfreindre « rien ne bloque ». La grille intérieure d'un plan
est simple — photographie au fond, une plaque de texte ancrée à un bord, une étiquette. C'est la
composition qui varie d'un plan à l'autre, pas le gabarit.

## Animation signature — `pli-de-nappe`

Les plans se **replient et se déplient en perspective**, charnière sur l'arête horizontale
qu'ils partagent avec le plan voisin. Le plan qu'on lit est à plat, face à nous. Celui qui sort par
le haut bascule en arrière autour de son arête basse ; celui qui arrive par le bas se déplie
autour de son arête haute. Entre les deux, on aperçoit l'argile : la table nue sous la nappe.

- `perspective: 900px` sur la section (qui clippe), `rotateX` sur le plan intérieur, angle
  plafonné à **±44°**. Le plafond n'est pas dicté par la lisibilité — le plan qu'on lit est
  toujours à pli nul, donc parfaitement à plat, et les angles forts ne concernent que les plans
  qui sortent ou qui arrivent. Il est dicté par ce qu'on veut voir : à 22° le pli maximal ne
  découvrait que 25 % d'argile, mesuré, et le geste passait inaperçu. À 44° il en découvre 58 %.
  La course est courte (six dixièmes d'écran) pour que l'angle soit franc pendant qu'on le
  regarde, et non étalé sur une plage qu'on ne traverse jamais.
- Une seule boucle rAF partagée (`lib/scroll.ts`), abonnement piloté par `IntersectionObserver`,
  arrêt sur `visibilitychange`, sortie tôt si la valeur n'a pas bougé.
- La boucle écrit **une** variable par plan, `--pli` (−1 → 0 → 1). Tout le reste est en CSS.
- **`rotateX` / `translateZ` / `opacity` uniquement.** Aucun `filter`, aucune géométrie.
- **État de repos = déplié, à plat, lisible.** Le HTML rend les plans plats ; c'est le script qui
  pose `data-pli` et les fait basculer. Sans JS, sans observateur, ou en `prefers-reduced-motion` :
  la séquence est là, entière. On perd l'effet, jamais le contenu.
- `will-change: transform` posé **seulement** pendant que le plan est abonné, retiré ensuite : un
  plan plein écran en couche de composition permanente coûte cher en mémoire GPU, ×5 par page.

### Effets secondaires — un seul geste, quatre échelles

Tous neufs, tous dans le vocabulaire du pli :

- `carte-depliee` — les lignes se déplient une à une depuis une charnière haute (`rotateX -75° → 0`) :
  les lignes du menu, les rangées de l'agenda, les lignes d'un titre, et le panneau du burger en
  mobile. Même geste, quatre tailles.
- `couvert-pose` — les petites étiquettes (prix, jour, durée) se posent avec une bascule courte et
  une montée de quelques pixels, comme une assiette qu'on dépose.
- `bord-de-nappe` — l'arête de pli porte un liseré de terre et une courte ombre portée ; leur
  intensité suit l'angle. C'est ce qui empêche le `rotateX` de ressembler à une diapositive qui
  tourne : sans arête éclairée, un pli n'est pas un pli. **L'ombre de l'arête et l'assombrissement
  de surface se calibrent ensemble**, jamais séparément : ils culminent tous deux au même endroit
  — le mince bandeau qu'occupe un plan presque replié — et s'y multiplient. À 0,62 et 0,72 pris
  isolément, le cumul montait à 0,86 : la photo ne passait plus et le bandeau devenait une barre
  plate en haut ou en bas de l'écran. Ramenés à 0,45 et 0,34, et l'ombre raccourcie sous la
  hauteur du bandeau qu'elle recouvrait entièrement, le cumul plafonne à 0,62.
- `plan-en-retrait` — dans un plan qui bascule, la photographie est en `translateZ` négatif et la
  plaque de texte en positif. Elles se décalent l'une par rapport à l'autre pendant le pli :
  de la profondeur réelle, jamais un décalage au défilement.
- `retombee-de-nappe` — en bas de chaque page, le dernier plan bascule au-delà de l'horizontale et
  découvre le pied de page : la table nue, en argile, avec sa trame de lin.

Primitives libres, réutilisées sans état d'âme : fondu-montant, stagger-grille, changement d'état
au survol.

## Anti-brief

1. **Aucune photographie en papier peint.** Une image de fond floue et anonyme derrière une
   colonne de texte pleine largeur, c'est le réflexe du secteur et c'est l'inverse du parti pris.
   Chaque plan est une photographie dont on peut nommer le sujet, et c'est le texte qui cède la
   place : 46ch de mesure, une soixantaine de mots au maximum. Un plan qui déborde se dédouble.
2. **Aucun voile noir plein écran pour forcer la lisibilité, aucun `backdrop-filter`.** C'est la
   rustine universelle du texte sur image, et elle éteint la photo sur toute sa surface. Ici la
   protection est **cuite dans le fichier**, **locale** à la zone du texte, et **mesurée** — ou
   bien le texte est posé sur une plaque opaque et la question ne se pose pas.
3. **Aucun hero centré à bouton coloré, aucune carte arrondie flottante à ombre douce, aucun
   dégradé flou.** Les plaques sont opaques, ancrées à un bord du cadre, avec un seul coin
   adouci. La seule ombre du site est celle de l'arête de pli, courte et dure.

S'y ajoutent les interdits de forme hérités : pas de bandeau défilant, pas de rideau d'intro, pas
de barre de progression, pas d'en-tête compacte, pas de parallaxe au défilement.

## Pages

| Page        | Contenu                                                                                                             | Ce qu'elle démontre                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `/`         | quatre plans : l'arrivée, la table dressée, le feu, le pays — plus le pied de page en retombée                      | la signature dans son usage plein                             |
| `/la-table` | le lieu et les mains qui cuisinent, cinq plans, plaques alternées gauche/droite                                     | que le gabarit tient sur la longueur sans devenir monotone     |
| `/le-menu`  | le menu du moment en lignes dépliantes, prix en étiquettes, deux plans photographiques en respiration               | `carte-depliee` et `couvert-pose` à pleine échelle             |
| `/reserver` | maquette de réservation en **état de démonstration explicite**, horaires, accès, table d'hôtes = une seule tablée   | densité d'information sur fond photographique                  |
| 404         | « Cette table n'est pas dressée » — un seul plan, même grammaire                                                    | cohérence jusqu'au bout                                        |

Contenus 100 % inventés : plats, producteurs, horaires, tarifs, lieu-dit. Aucun établissement réel,
aucun avis attribué à une personne identifiable. Le formulaire de réservation ne prétend rien
envoyer : il l'affiche.

## Photographies

**Douze emplacements, douze photographies distinctes, aucune répétition.** C'est le poste le plus
lourd du projet et il est budgété comme tel : **WebP, quatre largeurs par photo** (768 / 1280 /
1792 / 2240), une seule en `priority` par page, toutes les autres en `loading="lazy"` — un plan
plein écran est par définition hors viewport dès le deuxième. 48 fichiers, 4,2 Mo au total, la
variante la plus lourde à 303 Ko.

**Un fichier unique ne pouvait pas suffire, et c'est une erreur que j'ai faite d'abord.** Les plans
sont plein cadre **et** agrandis par le pli : un écran de 1920 réclame 2150 px de source. À
1500 px on servait 0,77 pixel d'image par pixel d'écran — un agrandissement de 30 %, donc le flou
et les pixels visibles. Mesuré après correction, en pixels d'image par pixel d'écran : **2,07** à
375, **0,98** à 1280, **1,14** à 1920. Reste 0,86 à 2560 : c'est la limite assumée, voir plus bas.

`next/image` compose le `srcset` via un **chargeur maison** (`lib/chargeur-image.ts`) : l'export
statique ne peut rien optimiser à la volée, et `unoptimized` ferait servir le même fichier à tous
les écrans — trop petit pour les grands, inutilement lourd pour un téléphone.

Trois garde-fous dans le script :

- **jamais d'upscale.** La largeur exploitable d'une photo est bornée par la largeur de sa source
  *et* par sa hauteur × 1,5 (le cadre est en 3:2). Fabriquer des pixels serait exactement le flou
  qu'on cherche à supprimer.
- **la qualité escalade par variante, pas par photo.** La brume de la vallée réclamait 88 pour
  tenir sa bande à 1792 px ; appliquée au 2240, cette qualité produisait un fichier de 485 Ko pour
  un besoin qui ne concernait qu'une autre taille.
- **un budget de poids par variante** (420 Ko), et **toute omission est journalisée**. Un plafond
  de couverture qui se tairait laisserait croire que l'échelle est complète.

**L'échelle s'arrête à 2240, et c'est un choix contraint.** `next/image` compose le `srcset` à
partir d'une liste unique de largeurs, la même pour toutes les images. Or deux sources plafonnent
vers 2250 et 3020 px : un cran à 3072 se retrouverait annoncé `3072w` en pointant vers le fichier
2240 — un descripteur faux, donc un upscale silencieux sur les très grands écrans. Un `srcset`
honnête pour les douze valait mieux qu'un cran de plus pour neuf. Conséquence : sur un moniteur de
2560, on est à 0,86 — légèrement adouci, jamais pixellisé.

Sujets retenus, tous compatibles avec le récit et avec le §3 bis :

| #   | Emplacement                                    | Sujet                                          |
| --- | ---------------------------------------------- | ---------------------------------------------- |
| 1   | `/` plan 1 — l'arrivée                         | ferme de pierre au petit matin, brume          |
| 2   | `/` plan 2 — la table dressée                  | longue table en bois, couverts dépareillés     |
| 3   | `/` plan 3 — le feu                            | cocotte en fonte sur braises                   |
| 4   | `/` plan 4 — le pays                           | pâture et reliefs volcaniques au couchant      |
| 5   | `/la-table` — les mains                        | mains qui pétrissent, cadrage serré, sans visage |
| 6   | `/la-table` — le potager                       | cageot de légumes terreux                      |
| 7   | `/la-table` — le garde-manger                  | bocaux et étagère de bois                      |
| 8   | `/la-table` — le pain                          | miches sur planche, croûte                     |
| 9   | `/la-table` — la salle vide                    | salle en fin de service, lumière basse         |
| 10  | `/le-menu` — respiration haute                 | herbes fraîches coupées                        |
| 11  | `/le-menu` — respiration basse                 | assiette dressée, vue du dessus                |
| 12  | `/reserver` — le plan de tête                  | chemin creux, entrée du lieu-dit               |

**Aucun visage identifiable, aucune étiquette.** Le piège du secteur, ce sont les bouteilles et les
fromages : une contre-étiquette lisible, et le mock emprunte la caution d'un producteur réel. Les
cadrages sont choisis sans étiquette, ou recadrés pour l'écarter. Licence vérifiée **à la source**
(Pexels / Unsplash), pas à l'URL. `scripts/preparer-photos.mjs` porte les URL, les recadrages et
les dimensions ; `CREDITS.md` est généré.

### Traitement — léger, parce qu'ici la photo doit se reconnaître

Le projet 2 a établi la règle : **une photo qu'on doit reconnaître échappe au traitement maison.**
Sur ce projet-ci, *toutes* les photos sont dans ce cas — c'est la définition du parti pris. Donc
pas de duotone, pas de bichromie : désaturation légère, teinte tirée vers la terre, et c'est tout.

**Le plafond de luminance, pas le plancher.** Le projet 2 était de l'encre sur du papier : c'est le
pixel le plus **sombre** qui décidait, et le plancher se posait par `composite` en `lighten`. Ici
c'est exactement l'inverse — encre claire sur argile — donc c'est le pixel le plus **clair** qui
décide, et le plafond se pose par `composite` en **`darken`** contre un gris plat. La raison de
préférer ça à une compression de plage est la même : `darken` ne touche **que** les pixels
au-dessus du seuil, tous les autres sortent au pixel près, l'image reste une image.

Deux corollaires transposés tels quels :

- le plafond se pose **un cran en dessous** de la valeur visée, parce que la compression JPEG
  dépasse **au-dessus** du seuil autour des contours, et c'est ce dépassement que mesure le contrôle ;
- `sharp` applique ses opérations dans son ordre interne : `greyscale()` passe après `tint()` et
  efface la teinte. La désaturation partielle se fait donc par `modulate({ saturation })`, jamais
  par `greyscale()` suivi d'un `tint()` dans la même passe. Contrôle par `.stats()` : les trois
  moyennes de canaux doivent différer.

**Le plafond ne s'applique pas à toute l'image**, sinon on tue les hautes lumières partout pour
protéger un titre posé dans un coin. Il est appliqué **dans la bande où le texte se pose**, avec un
voile d'argile en dégradé cuit dans le fichier sur cette bande seulement. La variante `fond` est
réglée **dans le composant `Plan`**, pas au cas par cas dans les pages — sinon une page finit par
l'oublier, et sur ce site-ci ce serait douze occasions de l'oublier.

Bords : jamais d'arête photographique nue. Les plans sont plein cadre, donc l'arête est celle du
pli — traitée par `bord-de-nappe`. Les photographies en encart, elles, ont leur bord dissous par
`mask-image`.

### Contraste sur les pixels rendus

Le calcul par couleurs de tokens ne voit pas ce qui est peint par-dessus — c'est le point n° 2 de
votre consigne, et c'est ce qui a coûté un demi-point sur tout le projet 2. Ici la surface exposée
est bien plus grande : douze photographies, une trame de lin, des voiles cuits.

Deux mesures, et je garde la pire :

1. **au build** — `scripts/preparer-photos.mjs` recompose, sur les pixels du JPEG produit, la chaîne
   exacte (voile cuit → opacité d'affichage → couleur de texte) dans la boîte de chaque bloc de
   texte, et sort le pire pixel par couleur de texte ;
2. **sur la page rendue** — une passe dans le navigateur, sur le build de production servi par
   `npm run apercu`, qui redessine dans un `canvas` l'image telle qu'affichée **plus toutes les
   couches peintes au-dessus** (voiles, trame de lin, plaques), lues par `getComputedStyle`, puis
   échantillonne min et max de luminance dans la boîte de chaque bloc de texte. À 375 px comme à
   1440 px, sur les cinq pages.

Le seuil de travail est **5:1**, pas 4,5:1. La marge n'est pas du confort : c'est ce qui permet
qu'une surprise à la mesure finale ne redemande pas de retoucher douze fichiers.

Et si une zone bloque, la correction porte **sur la couleur du texte à cet endroit** (surcharge
locale du token, comme `.sur-fond` au projet 2), pas sur la photo. Délaver une image jusqu'à ce
qu'un gris de 12 px passe AA revient à supprimer l'image — sur ce projet, à supprimer le projet.

## Technique

- Next.js 16 App Router, `output: 'export'`, TypeScript strict, Tailwind v4, `next/font`.
- **`basePath = '/mock-fact3'`** en production (dépôt `mock-fact3`), `assetPrefix` assorti,
  `trailingSlash: true`, chargeur d'images maison, `public/.nojekyll`, `robots.txt` en
  `Disallow: /`. Le `basePath` est à la charge du chargeur : Next ne le préfixe pas aux sources
  données sous forme de chaîne, seulement aux imports statiques.
  Calé dans `next.config.ts` au premier commit, pas à la fin.
- Composant `Lien` enveloppant `next/link` avec `prefetch={false}` : en export statique, chaque
  lien préchargé produit une 404 en console, en ligne aussi.
- Tout le CSS maison dans `@layer components` ; seul le bloc `prefers-reduced-motion` reste hors
  couche, parce que lui doit tout écraser.
- `min-w-0` sur toutes les cellules de grille, systématiquement.
- Une boucle rAF partagée et **un** `IntersectionObserver` partagé pour les entrées en scène
  (`lib/scroll.ts`), avancée rapportée à la hauteur de l'**écran**.
- `npm run apercu` : sert `out/` sous le `basePath`, **en gzip** — sans compression, toute mesure
  de performance faite sur l'aperçu est fausse.
- Footer commun : « Projet de démonstration — Développé par DEVAZU ».
- Métadonnées par page, image OG 1200×630, `app/icon.png`.

### Pièges propres au 3D CSS, anticipés

Ce sont les seuls du projet que les notes des projets 1 et 2 ne couvrent pas :

- **`overflow: hidden` aplatit `preserve-3d`.** L'élément qui clippe et l'élément qui porte le
  contexte 3D ne peuvent pas être le même : sinon `plan-en-retrait` ne produit strictement rien, et
  aucune erreur n'apparaît nulle part. Structure imposée : `section` (clippe + `perspective`) >
  `.plan` (`preserve-3d` + `rotateX`) > photo et plaque en `translateZ`.
- **`perspective-origin` doit rester CENTRÉ** — c'est `transform-origin`, sur le plan, qui fait la
  charnière. Déplacer le point de fuite sur l'arête paraît logique et ne l'est pas : un élément en
  `translateZ` négatif ne rétrécit alors plus vers le centre mais vers ce bord, et son arête
  opposée décolle. L'agrandissement qui compense la fuite suppose une réduction symétrique ; il ne
  couvre plus rien. Mesuré : 28 px d'argile nue au bord opposé à la charnière, contre 9 px de
  recouvrement une fois recentré. Le défaut grandit quand on raccourcit la fuite ou qu'on creuse
  la profondeur — il était invisible à 1400 px et 46 px, il saute aux yeux à 900 px et 80 px.
- **Un plan plein écran en couche de composition coûte cher** : `will-change` posé à l'abonnement
  et retiré au désabonnement, jamais en dur dans la feuille de style.
- **`backface-visibility: hidden`** sur les plans, pour éviter les artefacts de rastérisation à
  l'approche de 90°.
- **Ne pas promouvoir un plan plein écran en couche de composition au repos.** `will-change:
  transform` posé dès l'abonnement — donc pendant l'hydratation, quand le navigateur décode
  l'image prioritaire — cumulé à `preserve-3d` et `backface-visibility: hidden`, produit une
  couche qui peut sortir **vide** : mise en page correcte, rien de peint, et le contenu ne revient
  qu'au premier repaint forcé par un défilement. Les deux propriétés sont retirées (l'angle est
  plafonné, aucune face ne se retourne jamais) et le moteur ne se branche qu'après `load`.
- **`transform-style` ne bascule jamais entre `flat` et `preserve-3d`.** Sous `flat`, le
  `translateZ` de la photo est ignoré et elle rend à 1,11 ; sous `preserve-3d`, la fuite la ramène
  à 1,02. Basculer l'un pour l'autre fait sauter la photo de plusieurs pour cent à l'instant
  précis où le pli s'engage.

## Vérifications — résultats

| Contrôle                                                       | Résultat                                                              |
| -------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `npx tsc --noEmit`                                             | passe                                                                 |
| `npm run lint`                                                 | passe                                                                 |
| `npm run build`                                                | `out/` généré, 5 pages, 3,8 Mo dont 683 Ko de JS                      |
| Matrice 320/375/414/768/834/1024/1280/1536 × 5 pages           | zéro défilement horizontal, zéro débordement, zéro texte rogné        |
| Cibles tactiles                                                | toutes ≥ 44 px de haut                                                |
| Contrastes (bandes des photos, mesurés sur le JPEG au build)   | 12 photos × 2 bandes, **5,13:1** au pire                              |
| Contrastes (pixels rendus, trame et photos comprises)          | 5 pages × 5 formats, **5,35:1** au pire, aucun échec                  |
| Structure                                                      | un `h1` par page, ordre des titres correct, `alt` partout, `lang=fr`  |
| Charge des images                                              | une seule image non différée par page                                 |
| `prefers-reduced-motion`                                       | règles compilées, hors couche, `!important` sur les cinq gestes       |
| Aperçu servi en gzip sous le `basePath`                        | `content-encoding: gzip`, 4 routes en 200, l'inexistante en 404       |
| Mentions d'outil                                               | recherche sur tout le dépôt : aucune                                  |

**À juger sur `npm run apercu` dans un vrai navigateur, et pas ici :** la fluidité du pli et le
score Lighthouse. Le panneau de prévisualisation utilisé pendant le développement est en
`document.hidden` : il ne compose aucune frame, donc **ni `requestAnimationFrame` ni
`IntersectionObserver` ne s'y déclenchent**. Les deux moitiés de la signature ont donc été
vérifiées séparément — le contrat CSS en posant les variables à la main sur la page réelle
(la hauteur projetée tombe de 900 à 673 px au pli maximal, `preserve-3d` survit à
l'`overflow: hidden` de la section, `data-plat` repasse bien en 2D), et le calcul d'avancée hors
navigateur (symétrique, borné, nul au centre).

## Quatre choses apprises en route

- **La mesure sur les pixels rendus a trouvé ce que la mesure au build ne pouvait pas voir.**
  `object-fit: cover` recadre verticalement dès que l'écran est large et court : la bande protégée
  cuite dans le fichier sortait du cadre, et le titre tombait à **4,24:1** à 1536×700. Un
  `object-position: 50% 100%` remet la bande au bas du visible quel que soit le format. Sur
  téléphone, c'est la plaque qui poussait le titre hors de la bande — **2,52:1** : sous 1024, la
  titraille rejoint donc la plaque et redevient du texte sur une surface.
- **J'avais écrit la règle et je l'avais enfreinte.** Le brief dit que seule l'encre claire passe
  au-dessus d'une photo ; le sur-titre était en terre, à **2,87:1**. Même chose pour l'état courant
  de la navigation, qui est un état permanent et pas un survol qu'on pourrait négliger : il est
  passé au soulignement.
- **Le plafond de luminance garantit le plateau, pas la sonnerie.** Autour d'une flamme ou d'un
  éclat sur du métal mouillé, la DCT du JPEG déborde au-dessus du seuil, et ce débordement dépend
  du contraste local, pas du niveau du plafond : descendre celui-ci de 92 à 86 a creusé le plateau
  sans écrêter la sonnerie d'un centième. Le script a donc deux leviers dans cet ordre — la qualité
  JPEG, qui est la cause de l'artefact, puis le plafond, image par image.
- **Le panneau caché a révélé une vraie panne.** Sans frames, `IntersectionObserver` ne rappelle
  jamais, et les blocs en attente d'entrée restaient invisibles pour de bon. Il manquait le filet
  de sécurité : `revelerEnVue` pose désormais l'état d'arrivée au bout de 2,5 s quoi qu'il arrive.
  On perd l'effet, jamais le contenu.
