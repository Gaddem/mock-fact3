import photos from '@/data/photos.json'

/**
 * Chargeur d'images maison, pour un export statique.
 *
 * L'export ne peut rien optimiser à la volée : les tailles sont fabriquées à
 * l'avance par `scripts/preparer-photos.mjs`. Sans chargeur, `next/image`
 * n'émet qu'une seule source et le même fichier part sur toutes les tailles
 * d'écran — soit trop petit pour un grand écran (le flou), soit inutilement
 * lourd pour un téléphone.
 *
 * Next appelle cette fonction une fois par largeur de `deviceSizes` et
 * assemble le `srcset` ; le navigateur choisit ensuite selon la largeur réelle
 * et la densité de l'écran.
 *
 * Le `basePath` est à notre charge ici : Next ne le préfixe pas aux sources
 * données sous forme de chaîne, seulement aux imports statiques.
 */
const base = process.env.NODE_ENV === 'production' ? '/mock-fact3' : ''

type Manifeste = Record<string, { largeurs: number[] }>

const disponibles = photos as Manifeste

export default function chargeurImage({ src, width }: { src: string; width: number }) {
  const nom = src.replace(/^.*\//, '').replace(/\.\w+$/, '')
  const largeurs = disponibles[nom]?.largeurs

  // Une image hors manifeste (l'image de partage, une icône) est servie telle
  // quelle plutôt que réécrite vers un fichier qui n'existe pas.
  if (!largeurs?.length) return `${base}${src}`

  // La plus petite variante qui couvre la largeur demandée, sinon la plus
  // grande dont on dispose : jamais d'upscale, jamais de 404.
  const choisie = largeurs.find((l) => l >= width) ?? largeurs[largeurs.length - 1]
  return `${base}/images/${nom}-${choisie}.webp`
}
