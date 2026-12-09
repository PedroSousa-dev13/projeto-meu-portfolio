/** @type {import('next').NextConfig} */

// Em produção no GitHub Pages o projeto vive em /projeto-meu-portfolio.
// LOCAL: não definir NEXT_PUBLIC_BASE_PATH (a app corre em /).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const nextConfig = {
  // Export estático apenas no build de produção; o `next dev` não o suporta
  // bem com rotas dinâmicas ([locale], [slug]).
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: {
    // Export estático não tem otimizador de imagens; os logos são PNG locais.
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

const withNextIntl = require('next-intl/plugin')('./src/i18n.ts')

module.exports = withNextIntl(nextConfig)
