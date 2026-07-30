# Crédits photo

Les photos viennent de **Pexels** (licence Pexels : usage libre, y compris commercial, sans
attribution obligatoire — vérifiée à la source, sur la page de chaque photo). Elles sont
recadrées et ré-encodées par `scripts/preparer-photos.mjs`.

## Tailles

Chaque photo est produite en **WebP**, à plusieurs largeurs (`<nom>-<largeur>.webp`), et
`data/photos.json` recense celles qui existent réellement pour que le chargeur d'images compose
le `srcset`.

Un seul fichier de 1500 px ne pouvait pas suffire : les plans sont plein cadre **et** agrandis par
le pli, donc un écran de 1920 réclame 2150 px de source — on upscalait de 43 % au minimum, bien
davantage sur un écran à forte densité. D'où le manque de netteté et les pixels visibles.

Aucune photo ne monte au-delà de ce que sa source permet : la largeur exploitable est bornée par
la largeur de la source **et** par sa hauteur × 1,5 (le cadre est en 3:2). Fabriquer des pixels
serait exactement le flou qu'on cherche à supprimer.

WebP plutôt que JPEG : à qualité perçue égale il pèse environ moitié moins, et il tient beaucoup
mieux les dégradés lisses — le ciel du couchant est précisément le cas où le JPEG fait des
marches.

- `vallee-brumeuse` — https://www.pexels.com/photo/fog-rolling-through-valley-in-mountains-9930149/
  accueil — plan 1, l’arrivée · Une vallée de pâtures cloisonnées de murets de pierre, une grange isolée, la brume qui descend sur les reliefs
- `table-dressee` — https://www.pexels.com/photo/a-wooden-table-with-a-bowl-of-fruit-and-a-glass-of-wine-27796158/
  accueil — plan 2, la table · Un couvert dressé sur une table de bois brut devant un mur de chaux écaillé, une bougie, une coupe de fruits
- `feu-de-cuisine` — https://www.pexels.com/photo/two-old-rusty-pans-simmering-on-a-rustic-fireplace-of-a-portuguese-rural-kitchen-creating-a-nostalgic-scene-of-traditional-cooking-and-homely-warmth-19772743/
  accueil — plan 3, le feu · Deux grandes marmites qui mijotent sur un feu de bois, dans le foyer maçonné d’une cuisine de ferme
- `crete-au-couchant` — https://www.pexels.com/photo/orange-clouds-on-a-sunset-sky-over-green-hills-8957786/
  accueil — plan 4, le pays · Un versant d’herbe rase au-dessus d’une mer de nuages, le soleil couchant qui allume les crêtes
- `mains-a-la-pate` — https://www.pexels.com/photo/person-kneading-dough-10791762/
  la table — le tour de main · Deux mains qui pétrissent une pâte à pain sur une planche de bois farinée
- `cageot-du-potager` — https://www.pexels.com/photo/fresh-organic-vegetables-harvest-in-wooden-crate-33438410/
  la table — le potager · Un cageot de bois posé à même la terre du potager, rempli de tomates, poivrons et aubergines fraîchement cueillis
- `cave-aux-conserves` — https://www.pexels.com/photo/rustic-cellar-with-preserved-jars-of-food-28896291/
  la table — le garde-manger · Une cave voûtée en pierre sèche dont les planches portent des rangées de bocaux de conserves
- `miche-de-pain` — https://www.pexels.com/photo/freshly-baked-rustic-artisan-loaf-bread-30862328/
  la table — le pain · Une miche de pain au levain, croûte fendue, posée sur un plan sombre saupoudré de farine
- `pile-d-assiettes` — https://www.pexels.com/photo/pile-of-crockery-10900768/
  la table — le service · Une pile d’assiettes de grès tournées à la main, bords irréguliers, rangées dans une niche de bois
- `herbes-coupees` — https://www.pexels.com/photo/photo-of-assorted-herbs-on-wooden-surface-4113927/
  le menu — respiration haute · Des herbes fraîches coupées — romarin, aneth, persil, basilic — étalées sur une table de bois sombre
- `assiette-du-soir` — https://www.pexels.com/photo/food-on-plate-24245839/
  le menu — respiration basse · Une assiette de grès sombre vue du dessus, un pavé pané sur un lit de verdure et une crème claire
- `chemin-du-lieu-dit` — https://www.pexels.com/photo/scenic-rural-path-in-creuse-countryside-31439632/
  réserver — le plan de tête · Un chemin de terre à deux ornières qui monte entre des haies vives, arbres encore nus

La table d'hôtes, ses plats, ses producteurs et son lieu-dit sont inventés : ces photos
illustrent une marque fictive et ne représentent aucun établissement réel.

## Ce qui a été écarté

Douze emplacements, douze photographies, aucune répétition. Chaque candidate a été regardée en
entier avant d'être retenue ; 18 ont été écartées après examen :

- une ferme blanche à toit de tuiles rouges, entourée de tentes et de silhouettes — ni le pays, ni le droit à l’image
- un couchant sur des collines vertes barré par un horizon marin, avec deux randonneurs sur la crête
- une longue table de bois portant quatre bouteilles d’huile aux étiquettes parfaitement lisibles
- une salle voûtée avec réfrigérateur américain inox et guirlandes lumineuses — une salle louée, pas une table d’hôtes
- des marmites tripodes portant la marque « LEGE » en relief, et le pied d’une personne dans le cadre
- une cocotte suspendue dans la neige entre des bouleaux : du bivouac scandinave, pas une cuisine
- des cageots imprimés « CLÉMENTINE DE CORSE » et « LES DOMAINES », logos compris
- une cuisine de planches avec cagettes plastique rouges et bidons bleus — un autre continent
- un mur entier de bouteilles de vin étiquetées derrière les tables
- une salle à manger de maison privée, volets à barreaux, une silhouette dans l’embrasure
- un bocal « MASON » embossé au premier plan d’une étagère de conserves
- une assiette dressée avec, dans le même cadre, le menu d’un autre établissement, prix en dollars
- deux miches sur fond blanc, que le plafond de luminance aurait écrasées
- des pains de mie industriels sur ardoise — hors registre
- une étagère de pin blond et bougies rouges : le registre du meuble en kit
- une assiette gastronomique à fleurs comestibles, trop apprêtée pour une table d’hôtes
- un chemin bordé d’une haie taillée devant un pavillon de lotissement
- une route anglaise avec maison de brique et clocher — le mauvais pays

Le piège de ce secteur, ce sont les étiquettes — bouteilles, bocaux, cageots, ardoises de menu.
Une contre-étiquette lisible et le mock emprunte la caution d'un producteur réel. L'autre piège,
ce sont les visages : ici les mains travaillent seules.

## Traitement

Sur ce site la photographie est la substance : toutes les images doivent se reconnaître. Aucun
duotone, donc — seulement une désaturation partielle et deux couches légères qui les rapprochent
de la palette (argile en produit, terre en lumière douce).

Le texte se pose sur une **bande basse** dont le voile et le plafond de luminance sont cuits dans
le fichier, et non posés en CSS : un voile plein cadre éteindrait la photo sur toute sa surface,
et un `filter` sur une image de 1500 px la re-rastériserait à chaque frame dès qu'elle bouge.

Le plafond est posé par `composite` en `darken` contre un gris plat — seuls les pixels
au-dessus du seuil sont touchés, tous les autres sortent au pixel près. Il est réglé un cran en
dessous de la valeur visée : la compression JPEG déborde au-dessus du seuil autour des contours.

Mesure sur les pixels du fichier produit, pire pixel de la bande de titre :

- `vallee-brumeuse.jpg` — 5.07:1
- `table-dressee.jpg` — 5.05:1
- `feu-de-cuisine.jpg` — 5.19:1
- `crete-au-couchant.jpg` — 9.25:1
- `mains-a-la-pate.jpg` — 6.02:1
- `cageot-du-potager.jpg` — 5.44:1
- `cave-aux-conserves.jpg` — 5.67:1
- `miche-de-pain.jpg` — 6.10:1
- `pile-d-assiettes.jpg` — 5.34:1
- `herbes-coupees.jpg` — 5.55:1
- `assiette-du-soir.jpg` — 6.89:1
- `chemin-du-lieu-dit.jpg` — 5.06:1

Pire cas du site : **5.05:1** (`table-dressee`), pour un seuil de travail
fixé à 5:1. Seule l'encre claire (`--texte`) est autorisée par-dessus une photo : la terre
(`--accent`) demanderait un plafond deux fois plus bas et ne survivrait pas à l'image.
