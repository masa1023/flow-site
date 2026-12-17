import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { ArticleBody } from '@/components/articles/article-body'
import { formatArticleDate, getArticle } from '@/lib/articles'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  return (
    <article lang="ja" className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm text-muted-foreground">
          <Link href="/articles" className="underline underline-offset-4">
            記事
          </Link>
          <span className="mx-2">/</span>
          <time dateTime={article.publishedAt}>
            {formatArticleDate(article.publishedAt)}
          </time>
        </p>
        <h1 className="mb-8 text-3xl font-bold leading-snug md:text-4xl md:leading-snug">
          {article.title}
        </h1>

        <ArticleBody>{article.body}</ArticleBody>

        <aside className="mt-14 rounded-lg border bg-muted/40 p-6">
          <p className="font-semibold">自社での対応が難しい場合</p>
          <p className="mt-2 leading-loose text-muted-foreground">
            会社名と URL
            だけで、サイトを外から無料で点検します。パスワードはお聞きしません。
          </p>
          <Link
            href="/site-care"
            className="mt-4 inline-block font-semibold underline underline-offset-4"
          >
            無料点検の内容を見る
          </Link>
        </aside>
      </div>
    </article>
  )
}
