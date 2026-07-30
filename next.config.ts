import type { NextConfig } from 'next'

// Doit correspondre exactement au nom du dépôt GitHub : c'est lui qui donne
// le préfixe d'URL sur Pages. Un écart et tous les assets partent en 404.
const repo = 'mock-fact3'
const isProd = process.env.NODE_ENV === 'production'

const nextConfig: NextConfig = {
  output: 'export',
  basePath: isProd ? `/${repo}` : '',
  assetPrefix: isProd ? `/${repo}/` : '',
  images: {
    /**
     * Un chargeur maison plutôt que `unoptimized`.
     *
     * `unoptimized` fait servir un seul fichier à tous les écrans : ou bien
     * il est trop petit pour un grand écran — c'est le flou et les pixels
     * visibles —, ou bien il est inutilement lourd pour un téléphone. Le
     * chargeur pointe vers les variantes fabriquées à l'avance et laisse
     * `next/image` composer le `srcset`.
     */
    loader: 'custom',
    loaderFile: './lib/chargeur-image.ts',
    /**
     * Exactement l'échelle produite par `scripts/preparer-photos.mjs`. Les
     * laisser aux valeurs par défaut ferait demander des largeurs qui
     * n'existent pas, que le chargeur arrondirait à l'aveugle.
     */
    deviceSizes: [768, 1280, 1792, 2240],
  },
  trailingSlash: true,
  poweredByHeader: false,
}

export default nextConfig
