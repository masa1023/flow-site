import { Link } from '@/i18n/navigation'

export function SiteCareCta() {
  return (
    <aside className="my-12 rounded-2xl bg-neutral-950 p-6 text-white sm:p-8">
      <p className="text-xl font-bold leading-snug">
        自社での対応が難しいときは無料で点検します
      </p>
      <p className="mt-3 leading-loose text-neutral-300">
        サイトの URL
        をもとに外から状態を調べ、直す箇所を報告書にまとめてお送りします。パスワードはお聞きしません。法人・団体のサイトが対象です。
      </p>
      <Link
        href="/site-care"
        className="mt-5 inline-block rounded-lg bg-blue-600 px-6 py-3 font-bold text-white transition-colors hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
      >
        無料点検の内容を見る
      </Link>
    </aside>
  )
}
