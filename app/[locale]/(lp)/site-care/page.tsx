import type { Metadata } from 'next'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { ReportPreview } from '@/components/site-care/report-preview'
import { InspectionForm } from '@/components/site-care/inspection-form'
import { StickyCta } from '@/components/site-care/sticky-cta'

export const metadata: Metadata = {
  title: 'サーバー停止後のサイト無料点検・移行・保守',
  description:
    'お名前.com レンタルサーバー・ConoHa WING の停止を受けた法人・団体のサイトを、パスワードを預からずに無料で点検します。移行は 1 サイト 100,000 円、保守は月額 30,000 円で最低契約期間はありません。',
}

const container = 'mx-auto max-w-[1080px] px-5 sm:px-8'

function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-8 border-t-2 border-sc-ink pt-6 lg:mb-10">
      <h2 className="text-2xl font-bold leading-snug sm:text-[2rem]">
        {title}
      </h2>
      {lead && (
        <p className="mt-3 max-w-[40em] leading-loose text-sc-sub">{lead}</p>
      )}
    </div>
  )
}

function CtaLink({ id }: { id?: string }) {
  return (
    <a
      id={id}
      href="#inspection"
      className="inline-block bg-sc-green px-8 py-4 text-center text-lg font-bold text-white transition-colors hover:bg-sc-green-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-green focus-visible:ring-offset-2"
    >
      無料点検を申し込む
    </a>
  )
}

const situations = [
  '再開のメールは届いたが、パスワードの変更や設定ファイルの修正を誰がやるのか決まっていない',
  'サイトを作った会社や担当者と、もう連絡がつかない',
  'バックアップがあるのか、あるならどこにあるのか分からない',
  'また止まったときのことを考えると、同じサーバーに置いたままでよいのか迷っている',
]

const timeline = [
  {
    date: '12 月 13 日',
    title: 'サーバーが停止',
    body: 'DNS をサーバー会社と別のサービスで管理していたので、その日のうちに案内ページへ切り替えました。',
  },
  {
    date: '12 月 15 日',
    title: '別のサーバーへ復元を開始',
    body: '外部に保存していたバックアップとソースコードを使い、サーバーの再開を待たずに作業を始めました。',
  },
  {
    date: '12 月 17 日',
    title: '5 サイトを再公開',
    body: '公開前に全ページを機械で点検し、エラーと欠けた画像を直してから切り替えました。',
  },
]

const checks = [
  {
    item: '全ページの表示',
    body: '公開されているページを 1 ページずつ読み込み、エラーになるページを一覧にします。',
  },
  {
    item: '画像と PDF',
    body: '表示されない画像と、開けなくなった資料を洗い出します。',
  },
  {
    item: 'SSL 証明書',
    body: '有効期限と設定を確認します。',
  },
  {
    item: 'メールの認証設定',
    body: 'SPF・DKIM・DMARC を公開情報から確認します。未設定だと、会社のメールが迷惑メールに入りやすくなります。',
  },
  {
    item: 'バックアップと管理先',
    body: '外からは分からないので、お申し込みのあとに 3 つほど質問をお送りします。',
  },
  {
    item: '作り直しの向き不向き',
    body: 'WordPress をやめて、更新作業の要らない構成にできるサイトかどうかを見ます。',
  },
]

const maintenanceItems = [
  '初回の安全対応（各種パスワードの変更、設定ファイルの修正、全ページの点検、外部バックアップの設定）',
  '稼働の監視',
  'WordPress 本体とプラグインの更新',
  '外部バックアップの確認と、復元できるかの試験',
  '毎月の報告',
  '止まったときの復元と再公開（回数の上限なし）',
  '軽い修正とご相談（月 2 時間まで）',
]

const migrationItems = [
  '移行先サーバーのお申し込みへの同席',
  'サイトのデータの移行',
  '公開前に確認できる専用の URL',
  'DNS の切り替えと SSL 証明書の設定',
  '切り替え前後の全ページ点検',
  '移行後 2 か月の保守',
]

const promises = [
  {
    title: 'パスワードをお聞きしません',
    body: '当社からメールや電話でパスワードをお聞きすることはありません。作業で管理画面に入るときは、お客様に作業用のアカウントを発行していただきます。',
  },
  {
    title: '契約はお客様の名義のままです',
    body: 'サーバー、ドメイン、バックアップの保存先は、お客様の名義で契約します。当社との契約を終えても、サイトもバックアップもそのまま使えます。',
  },
  {
    title: '電話での営業はしません',
    body: '報告書をお渡ししたあと、有料の作業を申し込むかどうかはお客様が決めます。報告書は、今の制作会社への依頼にもそのまま使えます。',
  },
]

const limits = [
  {
    title: 'バックアップの無いサイトの復元',
    body: 'サーバーが止まっていて、外にバックアップも無い場合は復元できません。',
  },
  {
    title: '漏えいの有無の調査',
    body: 'サーバー内のデータが閲覧されたかどうかの調査は行いません。',
  },
  {
    title: '検索順位の回復の保証',
    body: '停止で下がった順位が元に戻ることは保証しません。',
  },
]

const steps = [
  {
    title: 'お申し込み',
    body: '会社名、サイトの URL、ご連絡先を送信します。入力は 1 分ほどです。',
  },
  {
    title: '報告書をお届け',
    body: '3 営業日以内に、点検の結果と直し方をまとめた報告書をメールでお送りします。',
  },
  {
    title: 'ご説明',
    body: 'ご希望の方には、オンラインで 30 分ほど内容をご説明します。',
  },
  {
    title: 'ご依頼',
    body: '保守や移行を任せたい場合だけ、お見積りとご契約に進みます。',
  },
]

const faqs = [
  {
    q: '本当に無料ですか。あとから費用はかかりませんか。',
    a: '点検と報告書は無料です。有料になるのは、保守や移行をご依頼いただいた場合だけです。ご依頼の前に、必ず金額をお伝えします。',
  },
  {
    q: 'なぜパスワードなしで点検できるのですか。',
    a: '公開されているページを 1 ページずつ機械で読み込み、エラーと欠けた画像を調べます。SSL 証明書とメールの認証設定も、公開されている情報から確認できます。バックアップの状況だけは外から分からないので、質問でうかがいます。',
  },
  {
    q: '今の制作会社との契約は、そのままでよいですか。',
    a: 'はい。報告書は制作会社への依頼にも使えます。制作会社と連絡がつかない場合は、当社で引き継ぐこともできます。',
  },
  {
    q: 'サーバーは移したほうがよいですか。',
    a: 'サイトによります。点検の結果とバックアップの状況を見て、今のサーバーのまま備えを整える方法と、移す方法の両方をお伝えします。',
  },
  {
    q: '保守を解約したら、サイトはどうなりますか。',
    a: 'そのまま動き続けます。サーバーもドメインもお客様の名義なので、解約の影響を受けません。外部バックアップの設定も残ります。',
  },
  {
    q: 'お名前.com や ConoHa WING 以外のサーバーでも頼めますか。',
    a: '無料点検は、今回の停止の影響を受けた法人・団体を優先しています。保守と移行は、ほかのサーバーをご利用の場合もお受けします。',
  },
  {
    q: '個人のブログも点検してもらえますか。',
    a: '申し訳ありませんが、法人と団体のサイトに限らせていただいています。',
  },
  {
    q: '遠方の会社でも対応できますか。',
    a: 'できます。点検も作業もオンラインで行うので、所在地は問いません。',
  },
]

export default function SiteCarePage() {
  return (
    <>
      {/* ヒーロー */}
      <section>
        <div
          className={`${container} grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-20`}
        >
          <div>
            <h1 className="text-[1.75rem] font-bold leading-[1.5] sm:text-[2.75rem] sm:leading-[1.4]">
              <span className="block whitespace-nowrap">
                再開した会社のサイトを
              </span>
              <span className="block whitespace-nowrap">無料で点検します</span>
            </h1>
            <p className="mt-6 max-w-[34em] text-[17px] leading-loose">
              会社名と URL だけで、全ページの表示、SSL
              証明書、メールの設定を外から調べ、3
              営業日以内に報告書をお送りします。パスワードはお聞きしません。
            </p>
            <div className="mt-8">
              <CtaLink id="hero-cta" />
              <p className="mt-3 text-sm text-sc-sub">
                法人・団体のサイトが対象です。受付は月 10 社まで。
              </p>
            </div>
          </div>
          <ReportPreview />
        </div>

        <div className="border-y border-sc-line bg-sc-band">
          <dl
            className={`${container} grid divide-y divide-sc-line sm:grid-cols-3 sm:divide-x sm:divide-y-0`}
          >
            <div className="py-5 sm:pr-6">
              <dt className="text-sm text-sc-sub">2026 年 12 月の実績</dt>
              <dd className="mt-1 font-bold leading-relaxed">
                停止中に 5 サイトを 2 日で再公開
              </dd>
            </div>
            <div className="py-5 sm:px-6">
              <dt className="text-sm text-sc-sub">契約の名義</dt>
              <dd className="mt-1 font-bold leading-relaxed">
                サーバーもドメインもお客様名義
              </dd>
            </div>
            <div className="py-5 sm:pl-6">
              <dt className="text-sm text-sc-sub">保守の契約期間</dt>
              <dd className="mt-1 font-bold leading-relaxed">
                最低期間なし。いつでも解約可
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 対象 */}
      <section className="py-14 lg:py-20">
        <div className={container}>
          <SectionHead title="こんな状況の会社に向けたサービスです" />
          <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
            <Image
              src="/images/site-care/desk-documents.jpg"
              alt=""
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 440px, 100vw"
              className="aspect-[16/9] w-full object-cover lg:aspect-auto lg:h-full"
            />
            <div>
              <ul className="divide-y divide-sc-line border-y border-sc-line">
                {situations.map((text) => (
                  <li key={text} className="flex gap-4 py-4 leading-loose">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] h-2.5 w-2.5 shrink-0 border border-sc-ink"
                    />
                    {text}
                  </li>
                ))}
              </ul>
              <p className="mt-6 leading-loose text-sc-sub">
                社内で対応できる会社は、確認する項目を順番にまとめた記事だけで足ります。
                <Link
                  href="/articles/rental-server-restart-checklist"
                  className="font-bold text-sc-ink underline underline-offset-4"
                >
                  再開後に会社のサイトで確認する 7 項目
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 実績 */}
      <section className="bg-sc-band py-14 lg:py-20">
        <div className={container}>
          <SectionHead
            title="停止中に、クライアントの 5 サイトを再公開しました"
            lead="2026 年 12 月 13 日、当社のクライアントのサイトも止まりました。サーバーの再開を待たずに別のサーバーへ復元し、作業を始めてから 2 日で公開しています。"
          />

          <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            <ol className="border-t border-sc-line">
              {timeline.map((entry) => (
                <li
                  key={entry.date}
                  className="grid gap-1 border-b border-sc-line py-5 sm:grid-cols-[7rem_1fr] sm:gap-6"
                >
                  <p className="font-bold tabular-nums text-sc-sub">
                    {entry.date}
                  </p>
                  <div>
                    <p className="text-lg font-bold">{entry.title}</p>
                    <p className="mt-2 leading-loose">{entry.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Image
              src="/images/site-care/desk-laptop.jpg"
              alt=""
              width={1600}
              height={1067}
              sizes="(min-width: 1024px) 440px, 100vw"
              className="aspect-[3/2] w-full object-cover lg:aspect-auto lg:h-full"
            />
          </div>

          <div className="mt-6 border-l-4 border-sc-amber bg-white p-6">
            <h3 className="font-bold">戻せなかったサイトもあります</h3>
            <p className="mt-2 max-w-[46em] leading-loose">
              サーバーの外にバックアップもソースコードも無かった 2
              サイトは復元できず、サーバーの再開を待つことになりました。復元できたかどうかは、止まる前にバックアップを外に置いていたかで決まりました。
            </p>
          </div>

          <h3 className="mt-12 text-xl font-bold">保守で最初に整える構成</h3>
          <p className="mt-2 max-w-[42em] leading-loose text-sc-sub">
            サイト、DNS、バックアップを別々の会社に分けます。DNS
            はドメイン名とサーバーを結びつける設定です。
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <figure className="border border-sc-line bg-white p-6">
              <figcaption className="font-bold">よくある構成</figcaption>
              <div className="mt-4 border-2 border-dashed border-sc-red p-4">
                <p className="text-sm text-sc-red">サーバー会社</p>
                <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-xs sm:gap-2 sm:text-sm">
                  <span className="whitespace-nowrap border border-sc-line py-3">
                    サイト
                  </span>
                  <span className="whitespace-nowrap border border-sc-line py-3">
                    DNS
                  </span>
                  <span className="whitespace-nowrap border border-sc-line py-3">
                    バックアップ
                  </span>
                </div>
              </div>
              <p className="mt-4 leading-loose">
                サーバー会社が止まると、案内を出すことも、バックアップを取り出すこともできません。
              </p>
            </figure>
            <figure className="border border-sc-ink bg-white p-6">
              <figcaption className="font-bold">整えたあとの構成</figcaption>
              <div className="mt-4 grid grid-cols-3 gap-1.5 text-center text-xs sm:gap-2 sm:text-sm">
                <div className="border-2 border-sc-green p-1.5 sm:p-2">
                  <p className="text-xs text-sc-green">サーバー会社</p>
                  <p className="mt-2 whitespace-nowrap border border-sc-line py-3">
                    サイト
                  </p>
                </div>
                <div className="border-2 border-sc-green p-1.5 sm:p-2">
                  <p className="text-xs text-sc-green">DNS の会社</p>
                  <p className="mt-2 whitespace-nowrap border border-sc-line py-3">
                    DNS
                  </p>
                </div>
                <div className="border-2 border-sc-green p-1.5 sm:p-2">
                  <p className="text-xs text-sc-green">保存先の会社</p>
                  <p className="mt-2 whitespace-nowrap border border-sc-line py-3">
                    バックアップ
                  </p>
                </div>
              </div>
              <p className="mt-4 leading-loose">
                サーバー会社が止まっても、DNS
                で案内ページへ切り替え、バックアップから別のサーバーに戻せます。
              </p>
            </figure>
          </div>
        </div>
      </section>

      {/* 無料点検 */}
      <section className="py-14 lg:py-20">
        <div className={container}>
          <SectionHead
            title="無料点検で調べること"
            lead="点検は外から見える範囲で行います。サーバーや管理画面には入りません。"
          />
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <dl className="border-t border-sc-line">
              {checks.map((check) => (
                <div
                  key={check.item}
                  className="grid gap-1 border-b border-sc-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
                >
                  <dt className="font-bold">{check.item}</dt>
                  <dd className="leading-loose">{check.body}</dd>
                </div>
              ))}
            </dl>
            <div className="self-start">
              <div className="border border-sc-ink">
                <div className="p-6">
                  <h3 className="font-bold">お預かりするもの</h3>
                  <p className="mt-2 leading-loose">
                    会社名、サイトの URL、ご連絡先
                  </p>
                </div>
                <div className="border-t border-sc-ink bg-sc-band p-6">
                  <h3 className="font-bold">お預かりしないもの</h3>
                  <p className="mt-2 leading-loose">
                    パスワード、サーバーや管理画面のログイン情報
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <CtaLink />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 料金 */}
      <section className="bg-sc-band py-14 lg:py-20">
        <div className={container}>
          <SectionHead
            title="点検のあとに任せられること"
            lead="料金は 1 サイトあたりです。サーバーの利用料は含みません。お客様の名義でサーバー会社へ直接お支払いいただきます。"
          />

          <div className="border border-sc-ink bg-white">
            <div className="grid gap-6 p-6 md:grid-cols-[17rem_1fr] md:gap-10 md:p-8">
              <div>
                <h3 className="text-xl font-bold">保守</h3>
                <p className="mt-3 flex items-baseline gap-1">
                  <span className="text-sm">月額</span>
                  <span className="text-4xl font-bold tabular-nums">
                    30,000
                  </span>
                  <span>円</span>
                </p>
                <p className="mt-1 text-sm text-sc-sub">税込 33,000 円</p>
                <p className="mt-4 leading-loose">
                  最低契約期間はありません。いつでも解約できます。
                </p>
              </div>
              <ul className="divide-y divide-sc-line border-y border-sc-line">
                {maintenanceItems.map((item) => (
                  <li key={item} className="py-3 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 border-t border-sc-ink p-6 md:grid-cols-[17rem_1fr] md:gap-10 md:p-8">
              <div>
                <h3 className="text-xl font-bold">サーバーの移行</h3>
                <p className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tabular-nums">
                    100,000
                  </span>
                  <span>円</span>
                </p>
                <p className="mt-1 text-sm text-sc-sub">税込 110,000 円</p>
                <p className="mt-4 leading-loose">
                  移行後 2 か月の保守を含みます。3 か月目からは月額 30,000
                  円で続けるか、そこで終えるかを選べます。
                </p>
              </div>
              <ul className="divide-y divide-sc-line border-y border-sc-line">
                {migrationItems.map((item) => (
                  <li key={item} className="py-3 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="mt-6 grid gap-x-10 gap-y-4 leading-loose md:grid-cols-2">
            <div>
              <dt className="font-bold">安全対応だけを頼む場合</dt>
              <dd>
                保守を契約せず、再開後の安全対応だけを 50,000 円（税込 55,000
                円）でお受けします。
              </dd>
            </div>
            <div>
              <dt className="font-bold">別途お見積りになるもの</dt>
              <dd>
                ネットショップや会員機能のあるサイトの移行、メールの移行、改ざんやマルウェアの調査と駆除。
              </dd>
            </div>
            <div className="md:col-span-2">
              <dt className="font-bold">WordPress をやめたい場合</dt>
              <dd>
                更新の少ない会社案内のサイトは、更新作業の要らない構成に作り直せることがあります。ご相談ください。
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 約束とできないこと */}
      <section className="py-14 lg:py-20">
        <div className={container}>
          <SectionHead
            title="先にお伝えしておくこと"
            lead="GMO インターネットは、今回の件に便乗した不審なメールや電話への注意を呼びかけています。当社の進め方と、対応できないことを先に書きます。"
          />
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="text-lg font-bold">お約束すること</h3>
              <dl className="mt-4 border-t border-sc-line">
                {promises.map((entry) => (
                  <div
                    key={entry.title}
                    className="border-b border-sc-line py-4"
                  >
                    <dt className="font-bold">{entry.title}</dt>
                    <dd className="mt-1 leading-loose">{entry.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-lg font-bold">対応できないこと</h3>
              <dl className="mt-4 border-t border-sc-line">
                {limits.map((entry) => (
                  <div
                    key={entry.title}
                    className="border-b border-sc-line py-4"
                  >
                    <dt className="font-bold">{entry.title}</dt>
                    <dd className="mt-1 leading-loose">{entry.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 流れ */}
      <section className="bg-sc-band py-14 lg:py-20">
        <div className={container}>
          <SectionHead title="お申し込みからの流れ" />
          <ol className="grid gap-px border border-sc-line bg-sc-line sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="bg-white p-6">
                <p className="flex h-8 w-8 items-center justify-center bg-sc-ink text-sm font-bold text-white">
                  {index + 1}
                </p>
                <p className="mt-4 text-lg font-bold">{step.title}</p>
                <p className="mt-2 leading-loose">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 担当者 */}
      <section className="py-14 lg:py-20">
        <div className={container}>
          <SectionHead title="点検も作業も、代表のエンジニアが担当します" />
          <div className="grid gap-8 md:grid-cols-[13rem_1fr] md:gap-12">
            <Image
              src="/images/avatar/masa.jpg"
              alt="株式会社Flow 代表取締役 南 政暢"
              width={416}
              height={416}
              className="w-40 md:w-full"
            />
            <div>
              <p className="text-xl font-bold">南 政暢</p>
              <p className="mt-1 text-sc-sub">株式会社Flow 代表取締役</p>
              <p className="mt-5 max-w-[40em] leading-loose">
                エンジニア・プロダクト責任者・取締役として 10 年以上、Web
                サービスを設計から運用まで作ってきました。2025 年に Flow
                を設立し、企業の Web
                サイトと業務システムの開発、保守を行っています。
              </p>
              <p className="mt-4 max-w-[40em] leading-loose">
                担当が私ひとりなので、受けられる数には限りがあります。その分、点検した本人が、ご説明から作業まで続けて対応します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* よくある質問 */}
      <section className="bg-sc-band py-14 lg:py-20">
        <div className={container}>
          <SectionHead title="よくある質問" />
          <div className="border-t border-sc-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-sc-line">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-bold leading-relaxed focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-green [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="relative mt-2 h-3.5 w-3.5 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-full before:-translate-y-1/2 before:bg-sc-ink after:absolute after:left-1/2 after:top-0 after:h-full after:w-0.5 after:-translate-x-1/2 after:bg-sc-ink group-open:after:hidden"
                  />
                </summary>
                <p className="max-w-[46em] pb-6 leading-loose">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 申し込み */}
      <section id="inspection" className="scroll-mt-16 py-14 lg:py-20">
        <div className={container}>
          <SectionHead
            title="無料点検のお申し込み"
            lead="3 営業日以内に、報告書をメールでお送りします。"
          />
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <InspectionForm />
            <div className="self-start border border-sc-line">
              <h3 className="border-b border-sc-line bg-sc-band px-6 py-3 font-bold">
                運営会社
              </h3>
              <dl className="grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-3 p-6 text-[15px] leading-relaxed">
                <dt className="text-sc-sub">会社名</dt>
                <dd>株式会社Flow</dd>
                <dt className="text-sc-sub">代表</dt>
                <dd>南 政暢</dd>
                <dt className="text-sc-sub">設立</dt>
                <dd>2025 年 6 月</dd>
                <dt className="text-sc-sub">所在地</dt>
                <dd>
                  〒150-0021
                  <br />
                  東京都渋谷区恵比寿西 2 丁目 4 番 8 号 ウィンド恵比寿ビル 8F
                </dd>
                <dt className="text-sc-sub">事業</dt>
                <dd>Web サイト・業務システムの開発と保守</dd>
                <dt className="text-sc-sub">連絡先</dt>
                <dd>hello@flow-inc.ai</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <StickyCta />
    </>
  )
}
