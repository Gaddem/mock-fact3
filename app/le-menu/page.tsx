import type { Metadata } from 'next'
import { Plan } from '@/components/plan'
import { Deplie } from '@/components/deplie'
import menu from '@/data/menu.json'
import herbes from '@/public/images/herbes-coupees.jpg'
import assiette from '@/public/images/assiette-du-soir.jpg'

export const metadata: Metadata = {
  title: 'Le menu',
  description:
    'Un seul menu pour toute la table, affiché le jeudi et servi jusqu’au dimanche. Cinq services, 42 €.',
}

export default function LeMenu() {
  return (
    <>
      <Plan
        photo={herbes}
        priorite
        premier
        alt="Des herbes fraîches coupées — romarin, aneth, persil, basilic — étalées sur une table de bois sombre à côté d’un bol de poivre."
        surTitre={menu.mise_a_jour}
        titre={menu.saison}
      >
        <div className="plaque toile">
          <p>
            Il change quand le potager change, c’est-à-dire souvent. Ce qui suit est celui de cette
            semaine.
          </p>
          <p className="plaque-note">{menu.prix} par personne, vin non compris.</p>
        </div>
      </Plan>

      <section className="bloc">
        <div className="bloc-corps">
          <h2 style={{ fontSize: 'clamp(1.9rem, 5vw, 3rem)', maxWidth: '18ch' }}>
            Cinq services, dans cet ordre
          </h2>

          <Deplie className="carte">
            {menu.plats.map((plat) => (
              <article key={plat.nom} className="carte-ligne">
                <p className="carte-moment">{plat.moment}</p>
                <div className="carte-detail">
                  <h3 className="carte-nom">{plat.nom}</h3>
                  <p className="plaque-note">{plat.detail}</p>
                </div>
              </article>
            ))}
          </Deplie>

          <div className="carte-notes">
            {menu.notes.map((note) => (
              <p key={note} className="plaque-note">
                {note}
              </p>
            ))}
          </div>
        </div>
      </section>

      <Plan
        photo={assiette}
        cote="droite"
        retombee
        alt="Une assiette de grès sombre vue du dessus : un pavé pané sur un lit de verdure et une crème claire."
        surTitre="Le soir même"
        titre="Ça sort de la cuisine quand c’est prêt"
      >
        <div className="plaque toile">
          <p>
            Il n’y a pas de minutage : les plats arrivent les uns après les autres, à la vitesse de
            la table. Comptez trois heures.
          </p>
        </div>
      </Plan>
    </>
  )
}
