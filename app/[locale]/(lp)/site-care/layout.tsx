import { BIZ_UDPGothic } from 'next/font/google'
import { Link } from '@/i18n/navigation'

const biz = BIZ_UDPGothic({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-biz',
  display: 'swap',
  preload: false,
})

export default function SiteCareLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      lang="ja"
      className={`${biz.variable} min-h-screen bg-white font-biz text-sc-ink antialiased [color-scheme:light]`}
    >
      <p className="bg-sc-ink px-5 py-2 text-center text-[13px] leading-snug text-white sm:text-sm">
        2026 年 12 月のお名前.com レンタルサーバー・ConoHa WING
        の停止を受けた、法人・団体向けのご案内です
      </p>

      <header className="sticky top-0 z-30 border-b border-sc-line bg-white">
        <div className="mx-auto flex h-14 max-w-[1080px] items-center justify-between px-5 sm:h-16 sm:px-8">
          <Link href="/site-care" className="flex items-baseline gap-3">
            <span className="text-lg font-bold">Flow Inc.</span>
            <span className="text-[13px] text-sc-sub sm:text-sm">
              サイトの点検・移行・保守
            </span>
          </Link>
          <Link
            href="/site-care#inspection"
            className="hidden bg-sc-green px-4 py-2 text-sm font-bold md:inline-block text-white transition-colors hover:bg-sc-green-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-green focus-visible:ring-offset-2"
          >
            無料点検を申し込む
          </Link>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t-2 border-sc-ink">
        <div className="mx-auto max-w-[1080px] px-5 pb-28 pt-8 text-sm leading-loose text-sc-sub sm:px-8 md:pb-10">
          <p>
            当社は GMO
            インターネットグループとは関係のない会社です。記載の会社名とサービス名は各社の商標または登録商標です。
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            <Link href="/" className="underline underline-offset-4">
              株式会社Flow のサイト
            </Link>
            <Link
              href="/security-policy"
              className="underline underline-offset-4"
            >
              情報セキュリティ基本方針
            </Link>
            <span>© {new Date().getFullYear()} Flow Inc.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
