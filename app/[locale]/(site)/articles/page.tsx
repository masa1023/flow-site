import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { formatArticleDate, getArticles } from '@/lib/articles'

export const metadata: Metadata = {
  title: '記事',
  description:
    '株式会社Flow が書いた、Web サイトの運用と保守についての記事です。',
}

export default function ArticlesPage() {
  const articles = getArticles()

  return (
    <div lang="ja" className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-10 text-3xl font-bold md:text-4xl">記事</h1>
        <ul className="divide-y border-y">
          {articles.map((article) => (
            <li key={article.slug} className="py-6">
              <time
                dateTime={article.publishedAt}
                className="text-sm text-muted-foreground"
              >
                {formatArticleDate(article.publishedAt)}
              </time>
              <h2 className="mt-1 text-xl font-semibold leading-snug">
                <Link
                  href={`/articles/${article.slug}`}
                  className="hover:underline underline-offset-4"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {article.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
