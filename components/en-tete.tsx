'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Lien } from './lien'

const PAGES = [
  { href: '/', libelle: 'La maison' },
  { href: '/la-table/', libelle: 'La table' },
  { href: '/le-menu/', libelle: 'Le menu' },
  { href: '/reserver/', libelle: 'Réserver' },
]

/**
 * En-tête posée sur le premier plan de la page, et qui s'en va avec lui.
 *
 * Elle ne colle pas au défilement, et c'est un choix : sur un site plein
 * cadre, une barre opaque permanente contredit le parti pris, et un fond
 * translucide au-dessus d'une photo est exactement le `backdrop-filter`
 * qu'on s'interdit. Elle ne survole donc qu'un seul plan par page — celui du
 * haut — dont la bande de tête est cuite dans le fichier et mesurée. La
 * navigation complète est reprise dans le pied de page.
 */
export function EnTete() {
  const chemin = usePathname()
  const [ouvert, setOuvert] = useState(false)
  const panneau = useRef<HTMLElement>(null)

  /**
   * Le panneau est monté plié, puis déplié.
   *
   * Le dépliage n'est pas un `animation-fill-mode` : une animation qui ne se
   * déclencherait pas laisserait un menu invisible mais cliquable. C'est une
   * transition, et l'état de repos reste l'état visible.
   *
   * La lecture de géométrie n'est pas superflue : elle force le calcul du
   * style de départ du nœud tout juste inséré. Sans elle, le navigateur voit
   * les deux états dans la même passe et ne transitionne pas. Le faire ici
   * plutôt que dans un `requestAnimationFrame` évite de dépendre d'un frame
   * qui peut ne jamais venir.
   */
  const armer = useCallback((noeud: HTMLDivElement | null) => {
    if (!noeud) return
    noeud.getBoundingClientRect()
    noeud.dataset.pose = 'oui'
  }, [])

  useEffect(() => {
    if (!ouvert) return

    const fermerAuClic = (evenement: MouseEvent) => {
      if (!panneau.current?.contains(evenement.target as Node)) setOuvert(false)
    }
    const fermerAEchap = (evenement: KeyboardEvent) => {
      if (evenement.key === 'Escape') setOuvert(false)
    }

    document.addEventListener('pointerdown', fermerAuClic)
    document.addEventListener('keydown', fermerAEchap)
    return () => {
      document.removeEventListener('pointerdown', fermerAuClic)
      document.removeEventListener('keydown', fermerAEchap)
    }
  }, [ouvert])

  const courante = (href: string) => (chemin === href ? 'page' : undefined)

  return (
    <header className="entete" ref={panneau}>
      <Lien href="/" className="mot-symbole">
        La&nbsp;Ferrandelle
      </Lien>

      <nav className="nav-liens" aria-label="Navigation principale">
        {PAGES.map((page) => (
          <Lien key={page.href} href={page.href} className="nav-lien" aria-current={courante(page.href)}>
            {page.libelle}
          </Lien>
        ))}
      </nav>

      <button
        type="button"
        className="bouton-menu"
        aria-expanded={ouvert}
        aria-controls="menu-mobile"
        aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
        onClick={() => setOuvert((etat) => !etat)}
      >
        <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" fill="none">
          <path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>

      {ouvert ? (
        <div className="panneau" id="menu-mobile" ref={armer}>
          {PAGES.map((page, rang) => (
            <Lien
              key={page.href}
              href={page.href}
              aria-current={courante(page.href)}
              onClick={() => setOuvert(false)}
              style={{ '--rang': rang } as React.CSSProperties}
            >
              {page.libelle}
            </Lien>
          ))}
        </div>
      ) : null}
    </header>
  )
}
