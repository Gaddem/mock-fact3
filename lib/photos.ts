/**
 * Les douze photographies du site, nommées une seule fois.
 *
 * Les plans reçoivent une chaîne et non un import statique : le chargeur
 * d'images a besoin du nom du fichier pour retrouver ses variantes, et un
 * import statique ne lui donnerait qu'une URL hachée. Passer par cet objet
 * plutôt que par des chaînes libres dans les pages rend la faute de frappe
 * impossible.
 */
export const PHOTOS = {
  valleeBrumeuse: '/images/vallee-brumeuse.webp',
  tableDressee: '/images/table-dressee.webp',
  feuDeCuisine: '/images/feu-de-cuisine.webp',
  creteAuCouchant: '/images/crete-au-couchant.webp',
  mainsALaPate: '/images/mains-a-la-pate.webp',
  cageotDuPotager: '/images/cageot-du-potager.webp',
  caveAuxConserves: '/images/cave-aux-conserves.webp',
  micheDePain: '/images/miche-de-pain.webp',
  pileDAssiettes: '/images/pile-d-assiettes.webp',
  herbesCoupees: '/images/herbes-coupees.webp',
  assietteDuSoir: '/images/assiette-du-soir.webp',
  cheminDuLieuDit: '/images/chemin-du-lieu-dit.webp',
} as const

export type Photo = (typeof PHOTOS)[keyof typeof PHOTOS]
