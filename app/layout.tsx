import type { Metadata } from 'next'
import { Fraunces, Sora } from 'next/font/google'
import { EnTete } from '@/components/en-tete'
import { PiedDePage } from '@/components/pied-de-page'
import './globals.css'

/**
 * Fraunces porte les titres : un serif un peu charnu, légèrement de travers,
 * qui a la main d'un peintre en lettres plutôt que celle d'une fonderie. Les
 * axes `SOFT` et `WONK` sont déclarés ici, sinon `font-variation-settings`
 * n'a rien à régler.
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['SOFT', 'WONK', 'opsz'],
  display: 'swap',
  variable: '--police-titre',
})

const sora = Sora({
  subsets: ['latin'],
  display: 'swap',
  variable: '--police-texte',
})

const base = process.env.NODE_ENV === 'production' ? '/mock-fact3' : ''

export const metadata: Metadata = {
  metadataBase: new URL('https://gaddem.github.io'),
  title: {
    default: 'La Ferrandelle — table d’hôtes au Cézallier',
    template: '%s — La Ferrandelle',
  },
  description:
    'Une seule tablée, un seul service. On mange ce qui a poussé là, à mille deux cents mètres, dans une ferme du Cézallier.',
  // Les mocks ne doivent pas polluer le référencement de devazu.fr avec des
  // marques fantômes.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'La Ferrandelle',
    title: 'La Ferrandelle — table d’hôtes au Cézallier',
    description:
      'Une seule tablée, un seul service. On mange ce qui a poussé là, à mille deux cents mètres.',
    images: [{ url: `${base}/images/og.png`, width: 1200, height: 630 }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${sora.variable}`}>
      <body>
        <a href="#contenu" className="evitement">
          Aller au contenu
        </a>
        <EnTete />
        <main id="contenu" style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </main>
        <PiedDePage />
      </body>
    </html>
  )
}
