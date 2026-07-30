import { Plan } from '@/components/plan'
import { Lien } from '@/components/lien'
import { PHOTOS } from '@/lib/photos'

export default function Accueil() {
  return (
    <>
      <Plan
        photo={PHOTOS.valleeBrumeuse}
        priorite
        premier
        alt="Une vallée de pâtures cloisonnées de murets de pierre sèche, une grange isolée au milieu des prés, la brume qui descend sur les reliefs."
        surTitre="Table d’hôtes · Cézallier"
        titre="On mange ce qui a poussé là"
      >
        <div className="plaque toile">
          <p>
            Une ferme au bout d’un chemin, à mille deux cents mètres. On y dresse une seule table,
            et on y sert ce que le plateau donne cette semaine-là.
          </p>
          <p className="plaque-note">Du jeudi au dimanche, un service à 19&nbsp;h&nbsp;30.</p>
        </div>
      </Plan>

      <Plan
        photo={PHOTOS.tableDressee}
        cote="droite"
        cadrage="60% 100%"
        alt="Un couvert dressé sur une table de bois brut devant un mur de chaux écaillé : une bougie, un verre, une coupe de fruits."
        surTitre="Une seule tablée"
        titre="Douze couverts, et l’on se parle"
      >
        <div className="plaque toile">
          <p>
            Pas de tables séparées, pas de carte. Une grande planche, douze chaises dépareillées, et
            le même menu pour tout le monde — celui du jour.
          </p>
          <div className="couverts">
            <span className="couvert">12 couverts</span>
            <span className="couvert">1 service</span>
            <span className="couvert" data-fort="">
              42&nbsp;€
            </span>
          </div>
        </div>
      </Plan>

      <Plan
        photo={PHOTOS.feuDeCuisine}
        alt="Deux grandes marmites qui mijotent sur un feu de bois, dans le foyer maçonné d’une cuisine de ferme, sous la porte de fonte du four à pain."
        surTitre="La cuisine"
        titre="Tout commence au feu"
      >
        <div className="plaque toile">
          <p>
            Le four chauffe le matin, la fonte prend le relais l’après-midi. Ce qui mijote sept
            heures n’a plus besoin qu’on s’en occupe : c’est la seule façon de cuisiner pour douze
            et de rester à table avec eux.
          </p>
        </div>
      </Plan>

      <Plan
        photo={PHOTOS.creteAuCouchant}
        cote="droite"
        retombee
        alt="Un versant d’herbe rase au-dessus d’une mer de nuages, le soleil couchant qui allume les crêtes."
        surTitre="Le pays"
        titre="Mille deux cents mètres, et le vent avec"
      >
        <div className="plaque toile">
          <p>
            L’hiver dure ici jusqu’en mai. C’est ce qui fait le goût de l’herbe, donc du lait, donc
            de tout le reste.
          </p>
          <p>
            <Lien href="/reserver/" className="lien-texte lien-touche">
              Retenir une place à table
            </Lien>
          </p>
        </div>
      </Plan>
    </>
  )
}
