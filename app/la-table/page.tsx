import type { Metadata } from 'next'
import { Plan } from '@/components/plan'
import mains from '@/public/images/mains-a-la-pate.jpg'
import cageot from '@/public/images/cageot-du-potager.jpg'
import cave from '@/public/images/cave-aux-conserves.jpg'
import miche from '@/public/images/miche-de-pain.jpg'
import assiettes from '@/public/images/pile-d-assiettes.jpg'

export const metadata: Metadata = {
  title: 'La table',
  description:
    'Le tour de main, le potager, le garde-manger, le pain et le service : ce qui se passe avant que la table soit dressée.',
}

export default function LaTable() {
  return (
    <>
      <Plan
        photo={mains}
        priorite
        premier
        alt="Deux mains qui pétrissent une pâte à pain sur une planche de bois farinée."
        surTitre="La table"
        titre="Rien qui vienne de loin"
      >
        <div className="plaque toile">
          <p>
            Ce qui arrive dans l’assiette a fait au plus une heure de route, et le plus souvent
            deux cents mètres. Le reste du travail se fait à la main, parce qu’on n’a pas de
            brigade.
          </p>
        </div>
      </Plan>

      <Plan
        photo={cageot}
        cote="droite"
        alt="Un cageot de bois posé à même la terre du potager, rempli de tomates, de poivrons et d’aubergines fraîchement cueillis."
        surTitre="Le potager"
        titre="Trente mètres de rang"
      >
        <div className="plaque toile">
          <p>
            Le carré derrière la grange donne de juillet à octobre. Ce qu’il ne donne pas, on ne le
            sert pas : c’est la raison pour laquelle il n’y a pas de carte.
          </p>
        </div>
      </Plan>

      <Plan
        photo={cave}
        alt="Une cave voûtée en pierre sèche dont les planches portent des rangées de bocaux de conserves."
        surTitre="Le garde-manger"
        titre="Le reste de l’année tient dans la cave"
      >
        <div className="plaque toile">
          <p>
            Deux cents bocaux montés entre août et octobre. C’est ce qui permet de servir des
            légumes en février sans aller les chercher à l’autre bout du monde.
          </p>
        </div>
      </Plan>

      <Plan
        photo={miche}
        cote="droite"
        alt="Une miche de pain au levain à la croûte fendue, posée sur un plan sombre saupoudré de farine."
        surTitre="Le pain"
        titre="Levain, farine du moulin d’en bas, et du temps"
      >
        <div className="plaque toile">
          <p>
            Trois miches par service, façonnées la veille au soir et enfournées le matin dans le
            four encore chaud de la veille.
          </p>
        </div>
      </Plan>

      <Plan
        photo={assiettes}
        retombee
        alt="Une pile d’assiettes de grès tournées à la main, aux bords irréguliers, rangées dans une niche de bois."
        surTitre="Le service"
        titre="Des assiettes qui ne vont pas ensemble"
      >
        <div className="plaque toile">
          <p>
            Elles viennent d’un atelier à deux vallées d’ici. Aucune n’est identique à sa voisine —
            on a arrêté d’essayer d’en faire un service.
          </p>
        </div>
      </Plan>
    </>
  )
}
