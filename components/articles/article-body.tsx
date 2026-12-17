import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link } from '@/i18n/navigation'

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
  table: ({ node: _node, ...props }) => (
    <div className="my-6 overflow-x-auto">
      <table
        className="w-full min-w-[34rem] border-collapse text-sm"
        {...props}
      />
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

export function ArticleBody({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </Markdown>
  )
}
