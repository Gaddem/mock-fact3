'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { mouvementReduit, revelerEnVue } from '@/lib/scroll'

type Props = {
  /** `deplie` pour ce qui a l'épaisseur d'une carte, `pose` pour ce qu'on dépose. */
  variante?: 'deplie' | 'pose'
  className?: string
  children: ReactNode
}

/**
 * Fait entrer les enfants directs depuis une charnière haute.
 *
 * Le même geste que la signature, deux échelles plus bas — les lignes du
 * menu, les rangées de l'agenda, les étiquettes.
 *
 * Deux points valent la peine :
 *
 * — on n'enveloppe pas vingt blocs à la main. Le composant repère après
 *   hydratation ceux qui sont encore sous la ligne de flottaison et leur pose
 *   l'état de départ. Les blocs déjà peints ne sont PAS touchés : leur poser
 *   l'état de départ après la première peinture les ferait clignoter.
 * — le rang du décalage se compte à partir du premier bloc caché, pas depuis
 *   le début de la liste. Sinon le douzième attendrait presque une seconde
 *   pour rien.
 */
export function Deplie({ variante = 'deplie', className, children }: Props) {
  const conteneur = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const boite = conteneur.current
    if (!boite || mouvementReduit()) return

    const nettoyages: Array<() => void> = []
    const flottaison = window.innerHeight * 0.92
    let premier = -1

    Array.from(boite.children).forEach((enfant, index) => {
      if (!(enfant instanceof HTMLElement)) return
      if (enfant.getBoundingClientRect().top < flottaison) return

      if (premier < 0) premier = index
      enfant.style.setProperty('--rang', String(Math.min(8, index - premier)))
      enfant.dataset.plie = 'attente'
      nettoyages.push(
        revelerEnVue(enfant, () => {
          enfant.dataset.plie = 'pose'
        }),
      )
    })

    return () => nettoyages.forEach((nettoyer) => nettoyer())
  }, [])

  return (
    <div ref={conteneur} className={[variante, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}
