import { Inter, Noto_Sans_JP } from 'next/font/google'
import { Waves } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { GoogleAdsTag } from '@/components/site-care/google-ads'

const latin = Inter({
  subsets: ['latin'],
  variable: '--font-lp-latin',
  display: 'swap',
})

const jp = Noto_Sans_JP({
  weight: ['400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-lp-jp',
  display: 'swap',
  preload: false,
})

const nav = [
  { label: '起きたこと', href: '/site-care#situation' },
  { label: '無料点検', href: '/site-care#about-inspection' },
  { label: '実績', href: '/site-care#record' },
  { label: '料金', href: '/site-care#pricing' },
  { label: 'よくある質問', href: '/site-care#faq' },
]

export default function SiteCareLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      lang="ja"
      className={`${latin.variable} ${jp.variable} min-h-screen bg-white font-lp text-neutral-900 antialiased [color-scheme:light]`}
    >
      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/90 text-white backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/site-care" className="flex items-center gap-2.5">
            <Waves className="h-7 w-7" aria-hidden="true" />
            <span className="text-lg font-bold tracking-tight">Flow Inc.</span>
            <span className="hidden border-l border-white/20 pl-3 text-[13px] text-neutral-300 sm:inline">
              サイトの点検・移行・保守
            </span>
          </Link>
          <nav
            aria-label="ページ内"
            className="hidden items-center gap-7 lg:flex"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-neutral-300 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/site-care#inspection"
            className="hidden rounded-lg bg-white px-4 py-2 text-sm font-bold text-neutral-950 transition-colors hover:bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 md:inline-block"
          >
            無料点検を申し込む
          </Link>
        </div>
      </header>

      <GoogleAdsTag />

      <main>{children}</main>

      <footer className="bg-neutral-950 text-neutral-400">
        <div className="mx-auto max-w-6xl px-5 pb-28 pt-12 sm:px-8 md:pb-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-white">
                <Waves className="h-7 w-7" aria-hidden="true" />
                <span className="text-lg font-bold tracking-tight">
                  Flow Inc.
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed">
                株式会社Flow
                <br />
                〒150-0021 東京都渋谷区恵比寿西 2 丁目 4 番 8 号
                ウィンド恵比寿ビル 8F
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/" className="transition-colors hover:text-white">
                株式会社Flow のサイト
              </Link>
              <Link
                href="/articles/rental-server-restart-checklist"
                className="transition-colors hover:text-white"
              >
                再開後に会社のサイトで確認する 7 項目
              </Link>
              <Link
                href="/security-policy"
                className="transition-colors hover:text-white"
              >
                情報セキュリティ基本方針
              </Link>
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-white"
              >
                プライバシーポリシー
              </Link>
            </div>
          </div>
          <p className="mt-10 border-t border-white/10 pt-6 text-[13px] leading-relaxed">
            当社は GMO
            インターネットグループとは関係のない会社です。記載の会社名とサービス名は各社の商標または登録商標です。
            <span className="mt-2 block">
              © {new Date().getFullYear()} Flow Inc.
            </span>
          </p>
        </div>
      </footer>
    </div>
  )
}
