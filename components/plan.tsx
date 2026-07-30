'use client'

import Image from 'next/image'
import { useEffect, useRef, type ReactNode } from 'react'
import { abonnerEnVue, avanceeSequence, mouvementReduit } from '@/lib/scroll'
import type { Photo } from '@/lib/photos'

type Props = {
  photo: Photo
  /** Ce que l'on voit. La photo porte le sens ici, elle n'est jamais décorative. */
  alt: string
  cadrage?: string
  surTitre?: string
  titre: ReactNode
  /** Côté de la plaque de texte. Alterner évite que la page devienne un gabarit. */
  cote?: 'gauche' | 'droite'
  /** Une seule image au-dessus de la ligne de flottaison par page. */
  priorite?: boolean
  /** Dernier plan de la page : son basculement découvre le pied de page. */
  retombee?: boolean
  /** Le premier plan d'une page porte son titre en h1. */
  premier?: boolean
  children?: ReactNode
}

/**
 * Un plan : une photographie plein cadre, un titre, et rien de plus que ce
 * qui tient sur une plaque.
 *
 * L'état de repos est l'état visible. Le HTML rend le plan à plat et
 * lisible ; c'est le script qui le fait basculer. Sans JS, sans observateur,
 * ou en `prefers-reduced-motion`, on perd le pli — jamais le contenu.
 */
export function Plan({
  photo,
  alt,
  cadrage,
  surTitre,
  titre,
  cote = 'gauche',
  priorite = false,
  retombee = false,
  premier = false,
  children,
}: Props) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const cadre = section.current
    if (!cadre || mouvementReduit()) return

    let dernier = Number.NaN
    let detacher: (() => void) | null = null

    let derniereEntree = Number.NaN

    const ecrire = () => {
      const mesure = avanceeSequence(cadre)
      // Arrondi avant comparaison : sans ça la valeur change à chaque frame
      // par le dernier chiffre, et la garde ne sert à rien. Une écriture de
      // style invalide le style même quand la valeur est identique.
      const pli = Math.round(mesure.pli * 500) / 500
      const entree = Math.round(mesure.entree * 200) / 200

      if (pli !== dernier) {
        dernier = pli
        cadre.style.setProperty('--pli', String(pli))
        cadre.style.setProperty('--pli-abs', String(Math.abs(pli)))
        // La charnière est l'arête que le plan partage avec son voisin :
        // celle du bas quand il sort par le haut, celle du haut quand il
        // arrive. Le basculement de repère se fait à pli nul, donc sans saut.
        cadre.style.setProperty('--origine', pli >= 0 ? '100%' : '0%')

        if (Math.abs(pli) < 0.005) cadre.setAttribute('data-plat', '')
        else cadre.removeAttribute('data-plat')
      }

      // Le premier plan d'une page est déjà à plat quand on arrive : il n'y a
      // pas de pli à attendre, donc rien à faire attendre au texte. On ne
      // touche pas à `--entree`, qui vaut 1 par défaut.
      if (!premier && entree !== derniereEntree) {
        derniereEntree = entree
        cadre.style.setProperty('--entree', String(entree))
      }
    }

    const brancher = () => {
      detacher = abonnerEnVue(cadre, ecrire, (actif) => {
        if (actif) return
        dernier = Number.NaN
        derniereEntree = Number.NaN
        cadre.style.setProperty('--pli', '0')
        cadre.style.setProperty('--pli-abs', '0')
        // On laisse le contenu visible en quittant les parages : un plan
        // hors champ qui garderait une entrée à zéro reviendrait vide.
        cadre.style.setProperty('--entree', '1')
        cadre.setAttribute('data-plat', '')
      })
    }

    /**
     * Le pli n'entre en scène qu'une fois la page peinte.
     *
     * Tant qu'il n'est pas branché, un plan est une section ordinaire : pas
     * de rotation, donc pas de couche de composition. Brancher pendant
     * l'hydratation revenait à promouvoir deux éléments plein écran au
     * moment exact où le navigateur décode l'image prioritaire — et une
     * couche promue à cet instant-là peut sortir vide, jusqu'à ce qu'un
     * défilement force le repaint.
     */
    if (document.readyState === 'complete') {
      brancher()
    } else {
      window.addEventListener('load', brancher, { once: true })
    }

    return () => {
      window.removeEventListener('load', brancher)
      detacher?.()
    }
  }, [premier])

  return (
    <section ref={section} className="plan" {...(retombee ? { 'data-retombee': '' } : {})}>
      <div className="plan-scene">
        <div className="plan-nappe">
          <div className="plan-photo">
            <Image
              src={photo}
              alt={alt}
              fill
              sizes="100vw"
              priority={priorite}
              style={cadrage ? ({ '--cadrage': cadrage } as React.CSSProperties) : undefined}
            />
          </div>

          <div className="plan-corps" data-cote={cote}>
            <div className="plan-titraille">
              {surTitre ? <span className="plan-sur-titre">{surTitre}</span> : null}
              {premier ? (
                <h1 className="plan-titre">{titre}</h1>
              ) : (
                <h2 className="plan-titre">{titre}</h2>
              )}
            </div>
            {children}
          </div>

          <div className="plan-arete" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
