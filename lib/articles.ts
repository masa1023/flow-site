import fs from 'node:fs'
import path from 'node:path'

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles')

export type Article = {
  slug: string
  title: string
  description: string
  publishedAt: string
  image?: string
  ogImage?: string
  body: string
}

function parse(file: string): Article {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8')
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const meta: Record<string, string> = {}
  for (const line of (match?.[1] ?? '').split('\n')) {
    const index = line.indexOf(':')
    if (index > 0)
      meta[line.slice(0, index).trim()] = line.slice(index + 1).trim()
  }
  // 本文の先頭にある題名の見出しは、ページ側で題名を出すので取り除く
  const body = (match?.[2] ?? raw).replace(/^\s*# .*\n/, '')

  return {
    slug: meta.slug ?? file.replace(/\.md$/, ''),
    title: meta.title ?? '',
    description: meta.description ?? '',
    publishedAt: meta.publishedAt ?? '',
    image: meta.image,
    ogImage: meta.ogImage,
    body,
  }
}

export function getArticles(): Article[] {
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((file) => file.endsWith('.md'))
    .map(parse)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((article) => article.slug === slug)
}

export function formatArticleDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number)
  return year && month && day ? `${year} 年 ${month} 月 ${day} 日` : date
}
