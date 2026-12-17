import { Link } from '@/i18n/navigation'

export function SiteCareCta() {
  return (
    <aside className="my-12 rounded-2xl bg-blue-600 p-6 text-white shadow-[0_18px_40px_-18px_rgba(37,99,235,0.8)] sm:p-8">
      <p className="text-xl font-bold leading-snug">
        自社での対応が難しいときは無料で点検します
      </p>
      <p className="mt-3 leading-loose text-blue-50">
        サイトの URL
        をもとに外から状態を調べ、直す箇所を報告書にまとめてお送りします。パスワードはお聞きしません。法人・団体のサイトが対象です。
      </p>
      <Link
        href="/site-care"
        className="mt-5 inline-block rounded-lg bg-white px-6 py-3 font-bold text-blue-700 transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600"
      >
        無料点検の内容を見る
      </Link>
    </aside>
  )
}
