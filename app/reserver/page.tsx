import type { Metadata } from 'next'
import { Plan } from '@/components/plan'
import { Deplie } from '@/components/deplie'
import chemin from '@/public/images/chemin-du-lieu-dit.jpg'

export const metadata: Metadata = {
  title: 'Réserver',
  description:
    'Douze couverts, un service à 19 h 30 du jeudi au dimanche. Comment venir au Pré Bécoud et comment retenir sa place.',
}

const CHAMPS = [
  { id: 'nom', libelle: 'Nom', type: 'text', exemple: 'Votre nom' },
  { id: 'courriel', libelle: 'Courriel', type: 'email', exemple: 'vous@exemple.fr' },
  { id: 'date', libelle: 'Soir souhaité', type: 'date', exemple: '' },
  { id: 'convives', libelle: 'Nombre de convives', type: 'number', exemple: '2' },
]

export default function Reserver() {
  return (
    <>
      <Plan
        photo={chemin}
        priorite
        premier
        alt="Un chemin de terre à deux ornières qui monte entre des haies vives, sous des arbres encore nus."
        surTitre="Au Pré Bécoud"
        titre="Le dernier kilomètre n’est pas goudronné"
      >
        <div className="plaque toile">
          <p>
            On quitte la départementale au calvaire, puis c’est tout droit. Le portail est ouvert
            à partir de 19&nbsp;heures.
          </p>
        </div>
      </Plan>

      <section className="bloc">
        <div className="bloc-corps reserver-grille">
          <div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 5vw, 3rem)', maxWidth: '16ch' }}>
              Retenir une place
            </h2>

            <p className="demo" role="note">
              Ce formulaire est une maquette&nbsp;: il n’envoie rien et les champs sont
              désactivés. Ce site est un projet de démonstration.
            </p>

            <Deplie variante="pose" className="formulaire">
              {CHAMPS.map((champ) => (
                <p key={champ.id} className="champ">
                  <label htmlFor={champ.id}>{champ.libelle}</label>
                  <input
                    id={champ.id}
                    name={champ.id}
                    type={champ.type}
                    placeholder={champ.exemple || undefined}
                    disabled
                  />
                </p>
              ))}
              <p>
                <button type="button" className="bouton" disabled>
                  Envoyer la demande
                </button>
              </p>
            </Deplie>
          </div>

          <div className="plaque toile">
            <h3 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Y venir</h3>
            <p>
              Au Pré Bécoud
              <br />
              63610 Vernouze-en-Cézallier
            </p>
            <p className="plaque-note">
              Du jeudi au dimanche, un seul service à 19&nbsp;h&nbsp;30. Douze couverts, jamais
              plus. Fermé de novembre à mars, quand la route du plateau ne se déneige pas.
            </p>
            <p className="plaque-note">
              Il n’y a pas de chambre&nbsp;: le bourg est à six kilomètres.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
