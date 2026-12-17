import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'

export const metadata: Metadata = {
  title: '無料点検のお申し込みを受け付けました',
  robots: { index: false, follow: false },
}

const next = [
  '1 営業日以内に、受付の確認と、バックアップについての質問をメールでお送りします。',
  '3 営業日以内に、点検の結果と直し方をまとめた報告書をお送りします。',
  'ご希望の方には、オンラインで 30 分ほど内容をご説明します。',
]

export default function SiteCareThanksPage() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-[720px] px-5 sm:px-8">
        <div className="border-t-2 border-sc-ink pt-6">
          <h1 className="text-2xl font-bold leading-snug sm:text-[2rem]">
            お申し込みを受け付けました
          </h1>
          <p className="mt-4 leading-loose">
            ありがとうございます。このあとの流れは次のとおりです。
          </p>
        </div>

        <ol className="mt-8 border-t border-sc-line">
          {next.map((text, index) => (
            <li key={text} className="flex gap-4 border-b border-sc-line py-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-sc-ink text-sm font-bold text-white">
                {index + 1}
              </span>
              <span className="leading-loose">{text}</span>
            </li>
          ))}
        </ol>

        <p className="mt-8 leading-loose text-sc-sub">
          当社からメールや電話でパスワードをお聞きすることはありません。メールが届かない場合は、hello@flow-inc.ai
          までご連絡ください。
        </p>

        <Link
          href="/articles/rental-server-restart-checklist"
          className="mt-8 inline-block font-bold underline underline-offset-4"
        >
          報告書を待つ間に: 再開後に会社のサイトで確認する 7 項目
        </Link>
      </div>
    </section>
  )
}
