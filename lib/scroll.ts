/**
 * Une seule boucle rAF pour tout ce qui dépend du défilement.
 *
 * Chaque plan s'abonne quand il approche du viewport et se désabonne quand il
 * en sort ; la boucle ne tourne que s'il reste un abonné, et s'arrête quand
 * l'onglet passe en arrière-plan.
 *
 * Écouter `scroll` serait plus court mais rate le défilement inertiel, le
 * zoom et les sauts d'ancre — et une poignée d'écouteurs qui recalculent
 * chacun leur géométrie coûtent plus cher qu'une boucle partagée.
 */

type Abonne = () => void

const abonnes = new Set<Abonne>()
let frame = 0

const boucle = () => {
  for (const abonne of abonnes) abonne()
  frame = abonnes.size ? requestAnimationFrame(boucle) : 0
}

const demarrer = () => {
  if (!frame && abonnes.size && !document.hidden) frame = requestAnimationFrame(boucle)
}

const arreter = () => {
  if (frame) {
    cancelAnimationFrame(frame)
    frame = 0
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) arreter()
    else demarrer()
  })
}

export function abonnerScroll(abonne: Abonne) {
  abonnes.add(abonne)
  demarrer()

  return () => {
    abonnes.delete(abonne)
    if (!abonnes.size) arreter()
  }
}

/** L'utilisateur a demandé moins de mouvement : on n'anime rien. */
export function mouvementReduit() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Abonne `abonne` seulement pendant que `cible` est proche du viewport.
 *
 * `pendant` reçoit `true` à l'abonnement et `false` au désabonnement : c'est
 * là qu'on pose et qu'on retire `will-change`. Un plan plein écran laissé en
 * couche de composition permanente coûte cher en mémoire GPU, et il y en a
 * cinq par page.
 */
export function abonnerEnVue(
  cible: Element,
  abonne: Abonne,
  pendant?: (actif: boolean) => void,
  marge = '25%',
) {
  let desabonner: (() => void) | null = null

  const observateur = new IntersectionObserver(
    ([entree]) => {
      if (entree.isIntersecting && !desabonner) {
        pendant?.(true)
        desabonner = abonnerScroll(abonne)
      } else if (!entree.isIntersecting && desabonner) {
        desabonner()
        desabonner = null
        pendant?.(false)
      }
    },
    { rootMargin: `${marge} 0px ${marge} 0px` },
  )

  observateur.observe(cible)

  return () => {
    observateur.disconnect()
    desabonner?.()
    pendant?.(false)
  }
}

/**
 * Un seul IntersectionObserver pour toutes les entrées en scène.
 *
 * Une page en compte plusieurs dizaines : autant d'observateurs séparés,
 * c'est autant de callbacks à faire tourner au même moment sur le fil
 * principal. Un observateur au niveau module, une entrée par élément, et on
 * se désabonne dès que l'élément est passé — il ne repasse jamais à
 * l'invisible.
 */
const rappels = new WeakMap<Element, () => void>()
let observateurEntree: IntersectionObserver | null = null

/**
 * Filet de sécurité de l'entrée en scène.
 *
 * L'état de départ d'une entrée est masqué : si l'observateur ne se
 * déclenche jamais, le bloc reste invisible — et il n'y a aucune erreur pour
 * le signaler. Le cas n'est pas théorique : dans un document que le
 * navigateur ne compose pas (onglet en arrière-plan, cadre hors écran),
 * `IntersectionObserver` ne rappelle pas du tout.
 *
 * Passé ce délai, on pose l'état d'arrivée quoi qu'il arrive. On perd
 * l'effet, jamais le contenu.
 */
const FILET = 2500

export function revelerEnVue(element: Element, quand: () => void) {
  observateurEntree ??= new IntersectionObserver(
    (entrees) => {
      for (const entree of entrees) {
        if (!entree.isIntersecting) continue
        reveler(entree.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )

  const reveler = (cible: Element) => {
    const rappel = rappels.get(cible)
    if (!rappel) return
    rappels.delete(cible)
    observateurEntree?.unobserve(cible)
    clearTimeout(minuterie)
    rappel()
  }

  rappels.set(element, quand)
  observateurEntree.observe(element)
  const minuterie = setTimeout(() => reveler(element), FILET)

  return () => {
    clearTimeout(minuterie)
    rappels.delete(element)
    observateurEntree?.unobserve(element)
  }
}

/**
 * Avancée du pli d'un plan, de −1 à 1.
 *
 * 0 quand le plan est centré : c'est celui qu'on lit, il est à plat.
 * Positif quand il est monté au-dessus du centre — il sort par le haut et
 * bascule autour de son arête basse. Négatif quand il arrive par le bas.
 *
 * L'écart se rapporte à la hauteur de l'ÉCRAN, jamais à celle du plan :
 * rapportée à l'élément, la course se termine alors qu'il dépasse à peine du
 * cadre, et l'effet est calculé, écrit, et jamais vu.
 */
export function avanceePli(element: Element, course = 0.78) {
  const boite = element.getBoundingClientRect()
  const hauteur = window.innerHeight
  const ecart = (hauteur / 2 - (boite.top + boite.height / 2)) / hauteur
  return Math.min(1, Math.max(-1, ecart / course))
}
