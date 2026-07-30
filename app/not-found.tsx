import type { Metadata } from 'next'
import { Lien } from '@/components/lien'

export const metadata: Metadata = {
  title: 'Page introuvable',
}

export default function Introuvable() {
  return (
    <section className="plan toile" data-plat="" data-simple="">
      <div className="plan-scene">
        <div className="plan-nappe">
          <div className="plan-corps">
            <div className="plan-titraille">
              <span className="plan-sur-titre">Erreur 404</span>
              <h1 className="plan-titre">Cette table n’est pas dressée</h1>
            </div>

            <div className="plaque">
              <p>
                La page demandée n’existe pas — ou n’existe plus. Le menu, lui, change toutes les
                semaines&nbsp;: c’est peut-être ce que vous cherchiez.
              </p>
              <p>
                <Lien href="/" className="lien-texte lien-touche">
                  Revenir à la maison
                </Lien>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
