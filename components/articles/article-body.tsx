import { Fragment } from 'react'
import Image from 'next/image'
import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link } from '@/i18n/navigation'
import { SiteCareCta } from '@/components/articles/site-care-cta'
import { StructureDiagram } from '@/components/site-care/diagrams'

const components: Components = {
  h2: ({ node: _node, ...props }) => (
    <h2 className="mt-14 mb-4 border-t pt-8 text-2xl font-bold" {...props} />
  ),
  h3: ({ node: _node, ...props }) => (
    <h3 className="mt-8 mb-3 text-lg font-semibold" {...props} />
  ),
  p: ({ node: _node, ...props }) => (
    <p className="my-4 leading-loose" {...props} />
  ),
  ul: ({ node: _node, ...props }) => (
    <ul className="my-4 list-disc space-y-2 pl-6 leading-relaxed" {...props} />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol
      className="my-4 list-decimal space-y-2 pl-6 leading-relaxed"
      {...props}
    />
  ),
  a: ({ node: _node, href = '', children, ...props }) =>
    href.startsWith('/') ? (
      <Link
        href={href}
        className="font-medium underline underline-offset-4"
        {...props}
      >
        {children}
      </Link>
    ) : (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium underline underline-offset-4"
        {...props}
      >
        {children}
      </a>
    ),
  img: ({ node: _node, src, alt = '', title }) =>
    typeof src === 'string' ? (
      <span className="my-8 block">
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={840}
          sizes="(min-width: 768px) 704px, 100vw"
          className="h-auto w-full rounded-xl border"
        />
        {title && (
          <span className="mt-2 block text-center text-sm text-muted-foreground">
            {title}
          </span>
        )}
      </span>
    ) : null,
  table: ({ node: _node, ...props }) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: ({ node: _node, ...props }) => (
    <th
      className="border bg-muted px-3 py-2 text-left font-semibold"
      {...props}
    />
  ),
  td: ({ node: _node, ...props }) => (
    <td className="border px-3 py-2 align-top leading-relaxed" {...props} />
  ),
}

// 原稿の「<!-- embed:名前 -->」の行を部品に置き換える
const EMBEDS: Record<string, React.ReactNode> = {
  'site-care-cta': <SiteCareCta />,
  structure: (
    <div className="my-8 text-neutral-900">
      <StructureDiagram stacked separatedLabel="会社を分けた構成" />
    </div>
  ),
}

const EMBED_LINE = /^<!-- embed:([a-z-]+) -->$/m

export function ArticleBody({ children }: { children: string }) {
  const parts = children.split(EMBED_LINE)

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <Fragment key={index}>{EMBEDS[part]}</Fragment>
        ) : (
          <Markdown
            key={index}
            remarkPlugins={[remarkGfm]}
            components={components}
          >
            {part}
          </Markdown>
        )
      )}
    </>
  )
}
