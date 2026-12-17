import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // 記事の Markdown を実行時に読むので、サーバーの成果物に含める
  outputFileTracingIncludes: {
    '/[locale]/articles': ['./content/articles/**'],
    '/[locale]/articles/[slug]': ['./content/articles/**'],
  },
}

const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
