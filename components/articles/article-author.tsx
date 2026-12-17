import Image from 'next/image'
import { Waves } from 'lucide-react'
import { Link } from '@/i18n/navigation'

const AUTHOR = {
  name: '南 政暢',
  role: '株式会社Flow 代表取締役',
  avatar: '/images/avatar/masa.jpg',
  bio: '10 年以上にわたり、Web サービスの設計、開発、運用に携わってきました。2025 年に株式会社Flow を設立し、企業の Web サイトや業務システムの開発と保守を手がけています。',
}

export const ARTICLE_AUTHOR_NAME = AUTHOR.name

function CompanyLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="株式会社Flow のトップページ"
      className={`inline-flex items-center gap-1.5 rounded-md font-bold text-foreground transition-opacity hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className ?? ''}`}
    >
      <Waves className="h-6 w-6 text-primary" aria-hidden="true" />
      Flow Inc.
    </Link>
  )
}

export function ArticleByline() {
  return (
    <div className="mb-8 flex items-center justify-between gap-4 border-y border-border py-4">
      <div className="flex items-center gap-3">
        <Image
          src={AUTHOR.avatar}
          alt=""
          width={416}
          height={416}
          sizes="44px"
          className="h-11 w-11 rounded-full object-cover"
        />
        <div>
          <p className="font-bold leading-tight">{AUTHOR.name}</p>
          <p className="mt-1 text-sm leading-tight text-muted-foreground">
            {AUTHOR.role}
          </p>
        </div>
      </div>
      <CompanyLogo className="shrink-0" />
    </div>
  )
}

export function ArticleAuthorCard() {
  return (
    <aside className="my-12 rounded-2xl border border-border p-6 sm:p-8">
      <h2 className="text-sm font-bold text-muted-foreground">著者</h2>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:gap-6">
        <Image
          src={AUTHOR.avatar}
          alt=""
          width={416}
          height={416}
          sizes="80px"
          className="h-20 w-20 shrink-0 rounded-full object-cover"
        />
        <div>
          <p className="text-lg font-bold">{AUTHOR.name}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{AUTHOR.role}</p>
          <p className="mt-3 leading-loose">{AUTHOR.bio}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:gap-5">
        <CompanyLogo className="self-start" />
        <p className="text-sm leading-relaxed text-muted-foreground">
          Web サイトと業務システムの開発、保守、AI 活用の支援を行う会社です。
        </p>
      </div>
    </aside>
  )
}
