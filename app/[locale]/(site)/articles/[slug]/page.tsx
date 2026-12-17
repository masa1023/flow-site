import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import {
  ARTICLE_AUTHOR_NAME,
  ArticleAuthorCard,
  ArticleByline,
} from '@/components/articles/article-author'
import { ArticleBody } from '@/components/articles/article-body'
import { SiteCareCta } from '@/components/articles/site-care-cta'
import { formatArticleDate, getArticle } from '@/lib/articles'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  const image = article.ogImage ?? article.image
  return {
    title: article.title,
    description: article.description,
    authors: [{ name: ARTICLE_AUTHOR_NAME }],
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      ...(image && { images: [{ url: image, width: 1200, height: 630 }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      ...(image && { images: [image] }),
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
        <h1 className="mb-6 text-3xl font-bold leading-snug md:text-4xl md:leading-snug">
          {article.title}
        </h1>

        <ArticleByline />

        {article.image && (
          <Image
            src={article.image}
            alt=""
            width={1600}
            height={900}
            priority
            sizes="(min-width: 768px) 704px, 100vw"
            className="mb-8 aspect-[16/9] w-full rounded-2xl object-cover"
          />
        )}

        <ArticleBody>{article.body}</ArticleBody>

        <ArticleAuthorCard />

        <SiteCareCta />
      </div>
    </article>
  )
}
