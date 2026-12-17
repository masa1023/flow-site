import type { Metadata } from 'next'
import { CircleCheck } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { GoogleAdsConversion } from '@/components/site-care/google-ads'

export const metadata: Metadata = {
  title: '無料点検のお申し込みを受け付けました',
  robots: { index: false, follow: false },
}

const next = [
  '1 営業日以内に、受付の確認とバックアップについての質問をメールでお送りします。',
  '3 営業日以内に、点検の結果と直し方をまとめた報告書をお送りします。',
  'ご希望の場合はオンラインで 30 分ほど内容をご説明します。',
]

export default function SiteCareThanksPage() {
  return (
    <section className="bg-neutral-50 py-16 lg:py-24">
      <GoogleAdsConversion />
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <div className="rounded-3xl border border-neutral-200 bg-white p-7 sm:p-10">
          <CircleCheck
            className="h-10 w-10 text-emerald-600"
            aria-hidden="true"
          />
          <h1 className="mt-5 text-2xl font-bold leading-snug tracking-tight sm:text-[2rem]">
            お申し込みを受け付けました
          </h1>
          <p className="mt-4 leading-[1.9] text-neutral-700">
            ありがとうございます。このあとの流れは次のとおりです。
          </p>

          <ol className="mt-8 space-y-5">
            {next.map((text, index) => (
              <li key={text} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <span className="leading-[1.9]">{text}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 border-t border-neutral-200 pt-6 text-[15px] leading-[1.9] text-neutral-600">
            当社からメールや電話でパスワードをお聞きすることはありません。メールが届かない場合は
            hello@flow-inc.ai までご連絡ください。
          </p>
        </div>

        <Link
          href="/articles/rental-server-restart-checklist"
          className="mt-6 block rounded-2xl border border-neutral-200 bg-white px-6 py-5 transition-colors hover:border-neutral-900"
        >
          <span className="text-sm text-neutral-600">報告書を待つ間に</span>
          <span className="mt-1 block font-bold">
            再開後に会社のサイトで確認する 7 項目
          </span>
        </Link>
      </div>
    </section>
  )
}
