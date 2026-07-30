# La Ferrandelle

**Démo en ligne : https://gaddem.github.io/mock-fact3/**

Site de démonstration pour une table d'hôtes imaginaire du Cézallier. Projet vitrine :
la marque, le lieu, les plats, les producteurs et les tarifs sont inventés.

Le parti pris est celui de la direction photo — le texte ne se fait pas illustrer par des
images, il les commente. Chaque page est une séquence de plans plein cadre qui se replient et
se déplient en perspective, avec un palier où le plan tient face au lecteur pendant que son
contenu entre.

## Pile

Next.js (App Router) en export statique, TypeScript strict, Tailwind v4, `next/font`.
Aucun serveur : le formulaire de réservation est une maquette et l'affiche.

## Développer

```bash
npm install
npm run dev
```

## Vérifier avant de pousser

```bash
npx tsc --noEmit && npm run lint && npm run build && npm run apercu
```

`npm run apercu` sert l'export sous son `basePath` de production **et en gzip**, comme Pages.
C'est la seule façon de juger la fluidité et de mesurer la performance : `next dev` sert React
non minifié, et sans compression le JS arrive trois fois plus gros qu'en ligne.

## Images

`npm run photos` régénère les douze photographies depuis leurs sources (Pexels, licences dans
`public/images/CREDITS.md`). Les fichiers produits sont commités : le build ne dépend jamais du
réseau. Chaque photo existe en quatre largeurs WebP, assemblées en `srcset` par
`lib/chargeur-image.ts` — l'export statique n'a pas d'optimiseur à la volée.

`npm run visuels` régénère l'icône et l'image de partage depuis leur source SVG.

## Le brief

[`BRIEF.md`](BRIEF.md) — direction artistique, anti-brief, et les mesures qui ont conclu
chaque arbitrage.

---

Projet de démonstration — Développé par DEVAZU
