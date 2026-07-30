import { Lien } from './lien'

/**
 * La table nue.
 *
 * Le pied colle au bas de la fenêtre, derrière le contenu. Il ne se voit
 * qu'à travers ce que le dernier plan découvre en basculant — c'est la
 * retombée de nappe.
 */
export function PiedDePage() {
  return (
    <footer className="pied toile">
      <div className="pied-corps">
        <div>
          <p className="mot-symbole">La&nbsp;Ferrandelle</p>
          <p className="plaque-note" style={{ marginTop: 10 }}>
            Au Pré Bécoud, 63610 Vernouze-en-Cézallier
            <br />
            Un seul service, du jeudi au dimanche, à 19&nbsp;h&nbsp;30
          </p>
          <p className="plaque-note" style={{ marginTop: 14 }}>
            Projet de démonstration — Développé par DEVAZU
          </p>
        </div>

        <nav className="pied-nav" aria-label="Navigation de pied de page">
          <Lien href="/">La maison</Lien>
          <Lien href="/la-table/">La table</Lien>
          <Lien href="/le-menu/">Le menu</Lien>
          <Lien href="/reserver/">Réserver</Lien>
        </nav>
      </div>
    </footer>
  )
}
