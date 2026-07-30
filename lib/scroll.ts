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
 * là qu'on remet un plan à plat quand il quitte les parages, pour qu'il ne
 * garde pas une rotation figée hors champ.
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
type Rappel = (instantane: boolean) => void

const rappels = new WeakMap<Element, Rappel>()
const minuteries = new WeakMap<Element, ReturnType<typeof setTimeout>>()
let observateurEntree: IntersectionObserver | null = null

/**
 * Sort un élément de son état d'attente, une fois pour toutes.
 *
 * `instantane` distingue les deux chemins : l'observateur laisse jouer la
 * transition, le filet de sécurité l'écarte. Un filet qui se contenterait de
 * lancer la transition ne garantirait rien — c'est précisément quand rien ne
 * s'anime qu'on a besoin de lui.
 */
function reveler(cible: Element, instantane: boolean) {
  const rappel = rappels.get(cible)
  if (!rappel) return

  rappels.delete(cible)
  observateurEntree?.unobserve(cible)

  const minuterie = minuteries.get(cible)
  if (minuterie !== undefined) {
    clearTimeout(minuterie)
    minuteries.delete(cible)
  }

  rappel(instantane)
}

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
 *
 * Le délai est court volontairement : une entrée en scène normale se joue
 * dans les cent millisecondes qui suivent le passage de l'observateur, et un
 * plein écran resté vide a l'air cassé bien avant deux secondes.
 */
const FILET = 1500

export function revelerEnVue(element: Element, quand: Rappel) {
  observateurEntree ??= new IntersectionObserver(
    (entrees) => {
      for (const entree of entrees) {
        if (entree.isIntersecting) reveler(entree.target, false)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )

  rappels.set(element, quand)
  observateurEntree.observe(element)
  // La minuterie va dans une WeakMap et non dans une variable de portée :
  // l'observateur est créé une seule fois, et sa fermeture ne connaîtrait
  // alors que la minuterie du tout premier élément observé. Chaque révélation
  // annulerait le filet d'un autre — celui-là précisément qui en aurait
  // besoin, puisqu'il n'est jamais passé devant l'observateur.
  minuteries.set(
    element,
    setTimeout(() => reveler(element, true), FILET),
  )

  return () => {
    const minuterie = minuteries.get(element)
    if (minuterie !== undefined) clearTimeout(minuterie)
    minuteries.delete(element)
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
 *
 * `course` est courte à dessein. Le pli atteint son amplitude quand le plan
 * s'est décalé de six dixièmes d'écran — il est alors encore visible d'un
 * bon quart. Une course longue étale le geste sur une plage qu'on ne
 * traverse jamais entièrement : l'angle reste petit tout le temps où on le
 * regarde.
 */
export function avanceePli(element: Element, course = 0.6) {
  const boite = element.getBoundingClientRect()
  const hauteur = window.innerHeight
  const ecart = (hauteur / 2 - (boite.top + boite.height / 2)) / hauteur
  return Math.min(1, Math.max(-1, ecart / course))
}

const borne = (valeur: number) => Math.min(1, Math.max(0, valeur))

/**
 * Les trois temps d'un plan : il se déplie, il tient, il se replie.
 *
 * Le plan est plus haut que l'écran et sa scène y est épinglée. Tant que
 * l'épingle tient, la scène ne bouge pas : c'est là que le contenu entre,
 * face à l'utilisateur, sur un plan parfaitement à plat.
 *
 * Rien n'est confisqué. On ne retient pas la molette, on ne détourne pas le
 * clavier, la barre de défilement reste franche : c'est le contenu qui tient
 * en place pendant que la page défile, pas le défilement qu'on empêche.
 *
 * Les deux bornes ne sont pas des constantes : elles se déduisent de la
 * géométrie réelle. `depliee` est l'instant où le haut du plan atteint le
 * haut de l'écran — l'épingle prend. `repliee` est celui où son bas atteint
 * le bas de l'écran — l'épingle lâche. Un plan plus court ou plus long
 * s'accommode donc tout seul.
 */
export function avanceeSequence(element: Element) {
  const boite = element.getBoundingClientRect()
  const ecran = window.innerHeight
  const total = boite.height + ecran
  if (total <= 0) return { pli: 0, entree: 1 }

  const t = (ecran - boite.top) / total
  const depliee = ecran / total
  const repliee = boite.height / total
  const palier = repliee - depliee

  // Plan pas plus haut que l'écran (la 404) : pas de palier, pas d'entrée
  // échelonnée, on retombe sur un pli simple.
  if (palier < 0.02) return { pli: Math.min(1, Math.max(-1, (t - 0.5) * 4)), entree: 1 }

  const pli =
    t < depliee
      ? -(1 - borne(t / depliee))
      : t > repliee
        ? borne((t - repliee) / (1 - repliee))
        : 0

  // Le contenu entre pendant la première moitié du palier ; le reste est du
  // temps de lecture, sans rien qui bouge.
  return { pli, entree: borne((t - depliee) / (palier * 0.5)) }
}
