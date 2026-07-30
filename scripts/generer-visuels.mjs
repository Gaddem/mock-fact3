/**
 * Génère l'icône du site et l'image de partage.
 *
 *   node scripts/generer-visuels.mjs
 *
 * Les deux sont dessinées en SVG puis rendues par `sharp` : la source reste
 * dans ce fichier, donc reproductible — un PNG committé seul ne se refait
 * pas.
 *
 * Le lien sera partagé : sans vignette, il arrive nu dans une conversation.
 */
import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ARGILE = '#241C18'
const ENCRE = '#F4EAE0'
const TERRE = '#D98E5A'
const BORDURE = '#3D302A'

const chemin = (relatif) => fileURLToPath(new URL(relatif, import.meta.url))

/**
 * Le motif de l'icône, c'est le pli : deux plans en perspective séparés par
 * une arête de terre. La même idée que la signature du site, réduite à un
 * carré de 32 px.
 */
const icone = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${ARGILE}"/>
  <path d="M96 176 L416 128 L416 248 L96 248 Z" fill="${ENCRE}" opacity="0.9"/>
  <path d="M96 264 L416 264 L416 384 L96 336 Z" fill="${ENCRE}" opacity="0.55"/>
  <rect x="96" y="250" width="320" height="12" fill="${TERRE}"/>
</svg>`

await sharp(Buffer.from(icone)).resize(512, 512).png().toFile(chemin('../app/icon.png'))
console.log('app/icon.png écrit — 512×512')

const echapper = (texte) =>
  texte.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${ARGILE}"/>
  <path d="M0 84 L1200 40 L1200 300 L0 300 Z" fill="${ENCRE}" opacity="0.07"/>
  <rect x="0" y="302" width="1200" height="6" fill="${TERRE}"/>
  <path d="M0 310 L1200 310 L1200 590 L0 546 Z" fill="${ENCRE}" opacity="0.035"/>

  <text x="88" y="196" fill="${TERRE}" font-family="Georgia, serif"
        font-size="26" letter-spacing="7">TABLE D'HÔTES · CÉZALLIER</text>

  <text x="88" y="290" fill="${ENCRE}" font-family="Georgia, serif" font-size="96">
    ${echapper('La Ferrandelle')}
  </text>

  <text x="88" y="404" fill="${ENCRE}" font-family="Georgia, serif" font-size="40" opacity="0.86">
    ${echapper('On mange ce qui a poussé là')}
  </text>

  <text x="88" y="470" fill="#B3A398" font-family="Georgia, serif" font-size="26">
    ${echapper('Douze couverts · un seul service · 19 h 30')}
  </text>

  <rect x="88" y="540" width="120" height="2" fill="${BORDURE}"/>
  <text x="88" y="582" fill="#B3A398" font-family="Georgia, serif" font-size="22">
    ${echapper('Projet de démonstration — Développé par DEVAZU')}
  </text>
</svg>`

const png = await sharp(Buffer.from(og)).png().toBuffer()
await writeFile(chemin('../public/images/og.png'), png)
console.log('public/images/og.png écrit — 1200×630')
