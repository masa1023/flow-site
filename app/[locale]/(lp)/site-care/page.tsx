import type { Metadata } from 'next'
import Image from 'next/image'
import {
  Check,
  ChevronDown,
  DatabaseBackup,
  FileCode2,
  FileSearch,
  FileText,
  GitBranch,
  History,
  ImageOff,
  KeyRound,
  Layers,
  Link2,
  MailCheck,
  Minus,
  MonitorX,
  ServerOff,
  ShieldCheck,
  X,
} from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { ReportPreview } from '@/components/site-care/report-preview'
import { OutageTimeline } from '@/components/site-care/outage-timeline'
import {
  StaticSiteDiagram,
  StructureDiagram,
} from '@/components/site-care/diagrams'
import { InspectionForm } from '@/components/site-care/inspection-form'
import { StickyCta } from '@/components/site-care/sticky-cta'
import { cn } from '@/lib/utils'

const title = 'サーバー再開後のサイト無料点検・移行・保守'
const description =
  '2026 年 12 月に停止したお名前.com レンタルサーバー・ConoHa WING をご利用の法人・団体向け。再開後のサイトをパスワードなしで無料点検し、直す箇所を報告書でお渡しします。移行は 1 サイト 100,000 円、保守は月額 30,000 円で最低契約期間はありません。'
const ogImage = '/images/site-care/og.png'

export const metadata: Metadata = {
  title,
  description,
  // 英語設定のブラウザは /en/site-care へ転送されるが、内容は同じ日本語のページ
  alternates: { canonical: '/site-care' },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: 'Flow Inc.',
    url: '/site-care',
    title,
    description,
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
}

const container = 'mx-auto max-w-6xl px-5 sm:px-8'

// 「|」で区切った単位でだけ折り返す
function Phrases({ text }: { text: string }) {
  return (
    <>
      {text.split('|').map((phrase) => (
        <span key={phrase} className="inline-block">
          {phrase}
        </span>
      ))}
    </>
  )
}

function SectionHead({
  title,
  lead,
  dark,
}: {
  title: string
  lead?: string
  dark?: boolean
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-14">
      <h2 className="text-[1.625rem] font-bold leading-[1.45] tracking-tight [font-feature-settings:'palt'] [word-break:auto-phrase] sm:text-4xl sm:leading-[1.4]">
        <Phrases text={title} />
      </h2>
      {lead && (
        <p
          className={cn(
            'mt-5 text-left leading-[1.9] sm:text-center sm:text-[17px] sm:[text-wrap:balance] sm:[word-break:auto-phrase]',
            dark ? 'text-neutral-300' : 'text-neutral-600'
          )}
        >
          {lead}
        </p>
      )}
    </div>
  )
}

function CtaLink({ id, className }: { id?: string; className?: string }) {
  return (
    <a
      id={id}
      href="#inspection"
      className={cn(
        'inline-block rounded-lg bg-blue-600 px-8 py-4 text-center text-lg font-bold text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.8)] transition-colors hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2',
        className
      )}
    >
      無料点検を申し込む
    </a>
  )
}

const remaining = [
  {
    icon: MonitorX,
    tone: 'bg-red-50 text-red-600',
    title: '表示されないページが残っている恐れ',
    body: '再開後に一部のサイトが正しく表示されない事象が公式に報告されています。トップページが開いても、下層のページや画像、問い合わせフォームに不具合が残っていることがあります。',
  },
  {
    icon: History,
    tone: 'bg-amber-50 text-amber-600',
    title: '12 月 12 日以降の更新が消えている恐れ',
    body: '復元に使われたのは 12 月 12 日 19 時 50 分より前のバックアップです。そのあとに公開したお知らせや、書き換えた料金・営業時間は古い内容に戻っている可能性があります。',
  },
  {
    icon: KeyRound,
    tone: 'bg-sky-50 text-sky-600',
    title: 'パスワードの変更と設定ファイルの修正',
    body: '一部の利用者はサーバー内のデータを閲覧された恐れがあると発表されています。利用者にはサーバーの管理画面、FTP、データベース、WordPress のパスワード変更が求められています。データベースのパスワードを変えたら設定ファイル（wp-config.php）も直さないと、サイト全体がエラー表示になります。',
  },
  {
    icon: DatabaseBackup,
    tone: 'bg-emerald-50 text-emerald-600',
    title: '次に止まったときの備え',
    body: '今回はサーバーの管理画面も止まったため、サーバーの中に置いたバックアップは取り出せませんでした。バックアップがサーバーの中にしか無いサイトは次に止まったときも再開を待つことになります。',
  },
]

const sources = [
  {
    label: 'お名前.com のお知らせ',
    href: 'https://www.onamae.com/news/article/11718',
  },
  {
    label: 'ConoHa WING のお知らせ',
    href: 'https://www.conoha.jp/wing/news/',
  },
  {
    label: 'GMO インターネットのお知らせ',
    href: 'https://internet.gmo/info/news/3',
  },
]

const situations = [
  'サイトを作った制作会社や担当者と、今は連絡がつかない',
  '再開のメールに書かれた作業を誰が担当するのか決まっていない',
  'バックアップがあるのか、どこにあるのかが分からない',
  '同じサーバーを使い続けてよいのか、判断がつかない',
]

const checks = [
  {
    icon: FileSearch,
    item: '全ページの表示',
    body: 'サイト内のページをプログラムで順番に開き、エラーになるページを一覧にします。',
  },
  {
    icon: ImageOff,
    item: '画像と PDF',
    body: '表示されない画像と、開けなくなった資料を洗い出します。',
  },
  {
    icon: ShieldCheck,
    item: 'SSL 証明書',
    body: '有効期限と設定を確認します。期限が切れると、ブラウザに警告が表示されます。',
  },
  {
    icon: MailCheck,
    item: 'メールの認証設定',
    body: 'SPF・DKIM・DMARC の設定を確認します。未設定だと、会社から送ったメールが迷惑メールに振り分けられやすくなります。',
  },
  {
    icon: DatabaseBackup,
    item: 'バックアップと管理先',
    body: '外からは分からないため、お申し込みのあとに 3 つほど質問をお送りします。',
  },
  {
    icon: Layers,
    item: 'WordPress 以外の選択肢',
    body: '更新作業の要らない構成に作り直せるサイトかどうかを確認します。',
  },
]

const steps = [
  {
    title: 'お申し込み',
    body: '会社名、サイトの URL、ご連絡先を送信します。入力は 1 分ほどです。',
  },
  {
    title: '報告書の受け取り',
    body: '3 営業日以内に、点検の結果と直し方をまとめた報告書がメールで届きます。',
  },
  {
    title: 'ご説明',
    body: 'ご希望の場合はオンラインで 30 分ほど内容をご説明します。',
  },
  {
    title: 'ご依頼',
    body: '保守や移行を任せたい場合だけ、お見積りとご契約に進みます。',
  },
]

const stats = [
  { value: '5', unit: 'サイト', label: 'サーバーの停止中に再公開' },
  { value: '2', unit: '日', label: '復元の開始から公開まで' },
  { value: '2', unit: 'サイト', label: '復元できず、再開を待った' },
]

const timeline = [
  {
    date: '12 月 13 日',
    title: 'サーバーが停止',
    body: 'DNS をサーバー会社とは別のサービスで管理していたため、その日のうちに案内ページへ切り替えました。',
  },
  {
    date: '12 月 15 日',
    title: '別のサーバーへ復元を開始',
    body: 'サーバーの外に保存していたバックアップとソースコードを使い、再開を待たずに作業を始めました。',
  },
  {
    date: '12 月 17 日',
    title: '5 サイトを再公開',
    body: '全ページをプログラムで点検し、エラーと表示されない画像を直してから公開しました。',
  },
]

const maintenanceItems = [
  '初回に再開後の安全対応を実施',
  'サイトが表示されているかの監視',
  'WordPress 本体とプラグインの更新',
  '外部バックアップの確認と、復元できるかの試験',
  '毎月の報告',
  'サイトが止まったときの復元と再公開（回数の上限なし）',
  '軽い修正とご相談（月 2 時間まで）',
]

const migrationItems = [
  '移行先サーバーのお申し込みのサポート（画面を共有しながら一緒に進めます）',
  'サイトのデータの移行',
  '公開前に確認できる専用の URL',
  'DNS の切り替えと SSL 証明書の設定',
  '切り替え前後の全ページ点検',
  '移行後 2 か月間の保守',
]

const rebuildPoints = [
  {
    icon: FileCode2,
    title: 'ページは公開前に書き出す',
    body: 'Next.js などのフレームワークでページをあらかじめ HTML として書き出します。配信は CDN（各地に置かれた配信用のサーバー）が行います。',
  },
  {
    icon: ServerOff,
    title: '公開する場所にプログラムを置かない',
    body: '閲覧者に届くのは書き出し済みのファイルだけです。WordPress のログイン画面やプラグインを狙った攻撃の対象から外れ、本体やプラグインの更新作業も無くなります。',
  },
  {
    icon: GitBranch,
    title: 'ソースコードは GitHub で管理する',
    body: 'サイトの中身は変更の履歴とあわせてお客様名義の GitHub に残ります。配信先で障害が起きても、同じ内容を別のサービスから公開し直せます。',
  },
  {
    icon: Link2,
    title: 'URL と更新の手段は引き継ぐ',
    body: 'ページの URL は変えないか、古い URL から転送します。お知らせのように社内で更新したい箇所には、ブラウザから使える管理画面を用意します。',
  },
]

const rebuildFit = ['会社案内', 'サービス紹介', '採用情報', '店舗や医院の案内']

const rebuildUnfit = [
  '社内で毎日のように記事を更新するサイト',
  'ネットショップ',
  '会員機能のあるサイト',
]

const destinations = [
  {
    label: 'WordPress のまま移す場合',
    hosts: [
      {
        name: 'エックスサーバー',
        logo: {
          src: '/images/site-care/logos/xserver-rental-server.png',
          width: 292,
          height: 95,
          className: 'h-8 w-auto',
        },
      },
      {
        name: 'さくらのレンタルサーバ',
        logo: {
          src: '/images/site-care/logos/sakura-internet.svg',
          width: 926,
          height: 360,
          className: 'h-10 w-auto',
        },
      },
      { name: 'AWS' },
    ],
  },
  {
    label: 'WordPress をやめて作り直す場合',
    hosts: [
      {
        name: 'Vercel',
        logo: {
          src: '/images/site-care/logos/vercel.svg',
          width: 261,
          height: 52,
          className: 'h-[18px] w-auto',
        },
      },
      { name: 'Cloudflare' },
    ],
  },
]

const promises = [
  {
    title: 'パスワードをお聞きしません',
    body: '当社からメールや電話でパスワードをお聞きすることはありません。作業で管理画面に入る必要があるときは、お客様に作業用のアカウントを発行していただきます。',
  },
  {
    title: '契約はお客様の名義のままです',
    body: 'サーバー、ドメイン、バックアップの保存先はすべてお客様の名義で契約します。当社との契約を終えても、サイトとバックアップはそのまま使えます。',
  },
  {
    title: '電話での営業はしません',
    body: '有料の作業を依頼するかどうかは報告書を読んでからお決めください。報告書は今の制作会社への依頼にもそのまま使えます。',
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
    body: '停止で下がった検索順位が元に戻ることは保証できません。',
  },
]

const faqs = [
  {
    q: '本当に無料ですか。あとから費用はかかりませんか。',
    a: '点検と報告書は無料です。費用がかかるのは保守や移行をご依頼いただいた場合だけです。ご依頼の前に、必ず金額をお伝えします。',
  },
  {
    q: 'なぜパスワードなしで点検できるのですか。',
    a: '公開されているページをプログラムで順番に開き、エラーと表示されない画像を調べるためです。SSL 証明書とメールの認証設定も、公開されている情報から確認できます。バックアップの状況だけは外から分からないので、質問でうかがいます。',
  },
  {
    q: '今の制作会社との契約はそのままでよいですか。',
    a: 'はい、そのままで構いません。報告書は制作会社への依頼にも使えます。制作会社と連絡がつかない場合は、当社で引き継ぐこともできます。',
  },
  {
    q: 'サーバーは移したほうがよいですか。',
    a: 'サイトによって異なります。点検の結果とバックアップの状況をもとに、今のサーバーのまま備えを整える方法と、別のサーバーへ移す方法の両方をお伝えします。',
  },
  {
    q: '保守を解約したら、サイトはどうなりますか。',
    a: 'そのまま動き続けます。サーバーもドメインもお客様の名義なので、解約の影響を受けません。外部バックアップの設定も残ります。',
  },
  {
    q: 'お名前.com や ConoHa WING 以外のサーバーでも頼めますか。',
    a: '無料点検は今回の停止の影響を受けた法人・団体を優先しています。保守と移行はほかのサーバーをご利用の場合もお受けします。',
  },
  {
    q: '個人のブログも点検してもらえますか。',
    a: '申し訳ありませんが、法人と団体のサイトに限らせていただいています。',
  },
  {
    q: '遠方の会社でも対応できますか。',
    a: '対応できます。点検も作業もオンラインで行うため、所在地は問いません。',
  },
]

export default function SiteCarePage() {
  return (
    <>
      {/* ヒーロー */}
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-48 right-[-12%] h-[38rem] w-[38rem] rounded-full bg-sky-500/25 blur-3xl" />
          <div className="absolute bottom-[-40%] left-[-12%] h-[30rem] w-[30rem] rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        </div>

        <div
          className={`${container} relative grid items-center gap-14 pb-16 pt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:pb-24 lg:pt-20`}
        >
          <div>
            <p className="inline-block rounded-full border border-white/[0.15] bg-white/5 px-3.5 py-1.5 text-[13px] leading-snug text-neutral-200">
              お名前.com レンタルサーバー・ConoHa WING
              をご利用の法人・団体の方へ
            </p>
            <h1 className="mt-6 text-[1.7rem] font-black leading-[1.4] tracking-tight [font-feature-settings:'palt'] [word-break:auto-phrase] sm:text-5xl sm:leading-[1.35] lg:text-[2.5rem] xl:text-[2.875rem]">
              <span className="block whitespace-nowrap">
                サーバー再開後のサイトを
              </span>
              <span className="block whitespace-nowrap bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent">
                無料で点検します
              </span>
            </h1>
            <p className="mt-6 max-w-[35em] leading-[1.9] text-neutral-300 sm:text-[17px]">
              2026 年 12
              月の不正アクセスで停止していたサーバーは順次再開しています。ただし再開後も、表示の確認やパスワードの変更といった利用者側の作業が残ります。サイトの
              URL
              をお知らせいただければ、外から状態を調べ、直す箇所を報告書にまとめてお送りします。
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-neutral-100">
              {['パスワードは不要', '報告書は 3 営業日以内', '費用は 0 円'].map(
                (text) => (
                  <li key={text} className="flex items-center gap-2">
                    <Check
                      className="h-4 w-4 text-sky-400"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {text}
                  </li>
                )
              )}
            </ul>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <CtaLink id="hero-cta" />
              <a
                href="#about-inspection"
                className="text-[15px] text-neutral-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
              >
                点検でわかることを見る
              </a>
            </div>
            <p className="mt-4 text-sm text-neutral-400">
              法人・団体のサイトが対象です。受付は月 10 社まで。
            </p>
          </div>
          <ReportPreview />
        </div>

        <div className="relative border-t border-white/10 bg-white/[0.03]">
          <dl
            className={`${container} grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0`}
          >
            {[
              {
                term: '今回の停止中の実績',
                desc: '5 サイトを 2 日で再公開',
              },
              {
                term: 'サーバーとドメインの契約',
                desc: 'すべてお客様の名義',
              },
              {
                term: '保守の契約期間',
                desc: '最低期間なし。いつでも解約可',
              },
            ].map((fact, index) => (
              <div
                key={fact.term}
                className={cn(
                  'py-5',
                  index === 0 && 'sm:pr-6',
                  index === 1 && 'sm:px-6',
                  index === 2 && 'sm:pl-6'
                )}
              >
                <dt className="text-[13px] text-neutral-400">{fact.term}</dt>
                <dd className="mt-1 font-bold">{fact.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 起きたことと残っている作業 */}
      <section id="situation" className="scroll-mt-16 py-16 lg:py-24">
        <div className={container}>
          <SectionHead
            title="再開の連絡が届いても、|利用者側の作業は残っています"
            lead="両サービスを運営する GMO インターネットの公式発表（2026 年 12 月 17 日時点）をもとに、起きたことと利用者に求められていることを整理しました。"
          />

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_20px_50px_-35px_rgba(0,0,0,0.35)] sm:p-9">
            <OutageTimeline />
          </div>

          <h3 className="mt-14 text-xl font-bold sm:text-2xl">
            再開後に確認が必要な 4 つのこと
          </h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {remaining.map((entry) => (
              <div
                key={entry.title}
                className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
                      entry.tone
                    )}
                  >
                    <entry.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-lg font-bold leading-snug">
                    {entry.title}
                  </p>
                </div>
                <p className="mt-4 leading-[1.9] text-neutral-700">
                  {entry.body}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-neutral-500">
            出典:{' '}
            {sources.map((source, index) => (
              <span key={source.href}>
                {index > 0 && '、'}
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-neutral-900"
                >
                  {source.label}
                </a>
              </span>
            ))}
            。最新の状況は各社のお知らせでご確認ください。
          </p>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-neutral-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <FileText
                className="mt-1 h-6 w-6 shrink-0 text-neutral-500"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <span className="font-bold">
                  社内で対応できる場合は記事をご利用ください。
                </span>
                <span className="mt-1 block text-neutral-600">
                  確認する項目と順番を手順とあわせてまとめています。
                </span>
              </p>
            </div>
            <Link
              href="/articles/rental-server-restart-checklist"
              className="shrink-0 rounded-lg border border-neutral-300 bg-white px-5 py-3 text-center text-[15px] font-bold transition-colors hover:border-neutral-900"
            >
              再開後に確認する 7 項目を読む
            </Link>
          </div>
        </div>
      </section>

      {/* 対象 */}
      <section className="bg-neutral-50 py-16 lg:py-24">
        <div
          className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}
        >
          <Image
            src="/images/site-care/office-check.jpg"
            alt=""
            width={1536}
            height={1024}
            sizes="(min-width: 1024px) 540px, 100vw"
            className="aspect-[3/2] w-full rounded-3xl object-cover lg:aspect-[4/5]"
          />
          <div>
            <h2 className="text-[1.625rem] font-bold leading-[1.45] tracking-tight [font-feature-settings:'palt'] [word-break:auto-phrase] sm:text-4xl sm:leading-[1.4]">
              <Phrases text="社内に詳しい人がいない|会社のためのサービスです" />
            </h2>
            <ul className="mt-8 space-y-3">
              {situations.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-3.5 rounded-xl border border-neutral-200 bg-white px-5 py-4 leading-relaxed"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                    <Check
                      className="h-3.5 w-3.5"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <p className="mt-7 leading-[1.9] text-neutral-700">
              どれかに当てはまる場合は、現状を調べる無料点検から始めてください。何から手を付ければよいかを報告書でお伝えします。
            </p>
          </div>
        </div>
      </section>

      {/* 無料点検 */}
      <section id="about-inspection" className="scroll-mt-16 py-16 lg:py-24">
        <div className={container}>
          <SectionHead
            title="無料点検でわかること"
            lead="サイトの URL をもとに、外から見える範囲を調べます。サーバーや管理画面には入らないため、パスワードは必要ありません。結果は項目ごとの判定と直し方を書いた報告書でお渡しします。"
          />

          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {checks.map((check) => (
              <div key={check.item} className="rounded-2xl bg-neutral-50 p-6">
                <dt className="flex items-center gap-3 font-bold">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-neutral-900 shadow-sm ring-1 ring-neutral-200">
                    <check.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {check.item}
                </dt>
                <dd className="mt-3 text-[15px] leading-[1.85] text-neutral-700">
                  {check.body}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 grid gap-6 rounded-2xl border border-neutral-900 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1fr_auto] lg:items-center lg:gap-10">
            <div>
              <h3 className="flex items-center gap-2 font-bold">
                <Check
                  className="h-5 w-5 text-emerald-600"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                お預かりするもの
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-700">
                会社名、サイトの URL、ご連絡先
              </p>
            </div>
            <div className="border-t border-neutral-200 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="flex items-center gap-2 font-bold">
                <X
                  className="h-5 w-5 text-red-600"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                お預かりしないもの
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-700">
                パスワード、サーバーや管理画面のログイン情報
              </p>
            </div>
            <CtaLink className="block w-full lg:w-auto" />
          </div>

          <h3 className="mt-16 text-xl font-bold sm:text-2xl">
            お申し込みからの流れ
          </h3>
          <ol className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="relative">
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-12 right-[-1.5rem] top-5 hidden h-px bg-neutral-300 lg:block"
                  />
                )}
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="mt-4 text-lg font-bold">{step.title}</p>
                <p className="mt-2 text-[15px] leading-[1.85] text-neutral-700">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 実績 */}
      <section
        id="record"
        className="scroll-mt-16 bg-neutral-950 py-16 text-white lg:py-24"
      >
        <div className={container}>
          <SectionHead
            dark
            title="停止中にクライアントの 5 サイトを|2 日で再公開しました"
            lead="今回の障害では当社のクライアントのサイトも止まりました。サーバーの再開を待たずに別のサーバーへ復元し、公開し直しています。"
          />

          <dl className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="px-2 py-6 text-center sm:px-6 sm:py-7"
              >
                <dd className="flex items-baseline justify-center gap-1.5">
                  <span className="bg-gradient-to-b from-white to-sky-300 bg-clip-text text-5xl font-black tabular-nums tracking-tight text-transparent sm:text-6xl">
                    {stat.value}
                  </span>
                  <span className="text-base font-bold sm:text-xl">
                    {stat.unit}
                  </span>
                </dd>
                <dt className="mt-2 text-xs leading-snug text-neutral-300 sm:text-sm">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
            <ol>
              {timeline.map((entry, index) => (
                <li
                  key={entry.date}
                  className="relative grid grid-cols-[1.25rem_1fr] gap-x-5 pb-9 last:pb-0"
                >
                  {index < timeline.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-[0.55rem] top-5 w-px bg-white/20"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'relative mt-1.5 h-[1.125rem] w-[1.125rem] rounded-full border-2',
                      index === timeline.length - 1
                        ? 'border-sky-400 bg-sky-400'
                        : 'border-white/40 bg-neutral-950'
                    )}
                  />
                  <div>
                    <p className="text-sm font-medium tabular-nums text-sky-300">
                      {entry.date}
                    </p>
                    <p className="mt-1 text-xl font-bold">{entry.title}</p>
                    <p className="mt-2 leading-[1.9] text-neutral-300">
                      {entry.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <Image
              src="/images/site-care/restored-sites.jpg"
              alt=""
              width={1536}
              height={1024}
              sizes="(min-width: 1024px) 460px, 100vw"
              className="aspect-[3/2] w-full rounded-3xl object-cover lg:aspect-auto lg:h-full"
            />
          </div>

          <div className="mt-10 rounded-2xl border border-amber-300/30 bg-amber-300/10 p-6 sm:p-7">
            <h3 className="font-bold text-amber-200">
              復元できなかったサイトもあります
            </h3>
            <p className="mt-2 max-w-[48em] leading-[1.9] text-neutral-200">
              サーバーの外にバックアップもソースコードも無かった 2
              サイトは復元できず、サーバーの再開を待ちました。結果を分けたのは止まる前にバックアップを外に置いていたかどうかです。
            </p>
          </div>
        </div>
      </section>

      {/* 構成 */}
      <section className="py-16 lg:py-24">
        <div className={container}>
          <SectionHead
            title="復元できるかどうかは|止まる前の構成で決まります"
            lead="保守では最初に、サイト、DNS、バックアップを別々の会社に分けます。DNS はドメイン名とサーバーを結びつける設定です。"
          />
          <StructureDiagram />
        </div>
      </section>

      {/* 料金 */}
      <section
        id="pricing"
        className="scroll-mt-16 bg-neutral-50 py-16 lg:py-24"
      >
        <div className={container}>
          <SectionHead
            title="点検のあとに依頼できること"
            lead="報告書を受け取ったあと、自社で直すか、制作会社に頼むか、当社に任せるかはお客様が決めます。当社にご依頼いただく場合の料金は次のとおりです。"
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col rounded-3xl bg-neutral-950 p-7 text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] sm:p-9">
              <p className="self-start rounded-full bg-white/10 px-3 py-1 text-[13px] text-neutral-200">
                今のサーバーを使い続ける場合
              </p>
              <h3 className="mt-5 text-2xl font-bold">保守</h3>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                <span className="whitespace-nowrap text-sm text-neutral-300">
                  月額
                </span>
                <span className="text-5xl font-black tabular-nums tracking-tight">
                  30,000
                </span>
                <span className="font-bold">円</span>
                <span className="w-full whitespace-nowrap text-sm text-neutral-400 sm:ml-2 sm:w-auto">
                  税込 33,000 円
                </span>
              </p>
              <ul className="mt-7 space-y-3 border-t border-white/10 pt-7">
                {maintenanceItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-sky-400"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-7 text-sm leading-relaxed text-neutral-300">
                最低契約期間はありません。いつでも解約できます。
              </p>
            </div>

            <div className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-7 sm:p-9">
              <p className="self-start rounded-full bg-neutral-100 px-3 py-1 text-[13px] text-neutral-700">
                別のサーバーへ移す場合
              </p>
              <h3 className="mt-5 text-2xl font-bold">サーバーの移行</h3>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                <span className="text-5xl font-black tabular-nums tracking-tight">
                  100,000
                </span>
                <span className="font-bold">円</span>
                <span className="w-full whitespace-nowrap text-sm text-neutral-500 sm:ml-2 sm:w-auto">
                  税込 110,000 円
                </span>
              </p>
              <ul className="mt-7 space-y-3 border-t border-neutral-200 pt-7">
                {migrationItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-blue-600"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-xl bg-neutral-50 p-5">
                <p className="text-sm font-bold">移行先の例</p>
                <dl className="mt-3 space-y-3">
                  {destinations.map((group) => (
                    <div key={group.label}>
                      <dt className="text-[13px] text-neutral-500">
                        {group.label}
                      </dt>
                      <dd className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {group.hosts.map((host) => (
                          <span
                            key={host.name}
                            className="flex h-16 items-center justify-center rounded-lg border border-neutral-200 bg-white px-3 font-bold"
                          >
                            {host.logo ? (
                              <Image
                                src={host.logo.src}
                                alt={host.name}
                                width={host.logo.width}
                                height={host.logo.height}
                                unoptimized
                                className={host.logo.className}
                              />
                            ) : (
                              host.name
                            )}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[13px] leading-relaxed text-neutral-500">
                  ここに無いサーバーへの移行もご相談ください。ロゴは各社の商標で、各社と当社の間に提携関係はありません。
                </p>
              </div>
              <p className="mt-auto pt-7 text-sm leading-relaxed text-neutral-600">
                3 か月目からは月額 30,000
                円で保守を続けるか、そこで終えるかを選べます。
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-neutral-600">
            料金は 1
            サイトあたりです。サーバーの利用料は含みません。サーバーはお客様の名義で契約し、利用料はサーバー会社へ直接お支払いいただきます。
          </p>

          <dl className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <dt className="font-bold">再開後の安全対応</dt>
              <dd className="mt-2 leading-[1.9] text-neutral-700">
                各種パスワードの変更、設定ファイルの修正、全ページの点検、外部バックアップの設定をまとめて行います。保守の初回に含まれます。この作業だけを依頼する場合は
                50,000 円（税込 55,000 円）です。
              </dd>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <dt className="font-bold">別途お見積りになるもの</dt>
              <dd className="mt-2 leading-[1.9] text-neutral-700">
                ネットショップや会員機能のあるサイトの移行、メールの移行、改ざんやマルウェアの調査と駆除。
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* WordPress をやめる */}
      <section className="py-16 lg:py-24">
        <div className={container}>
          <SectionHead
            title="WordPress をやめるという選択肢"
            lead="WordPress のサイトはページを開くたびにサーバー上のプログラムとデータベースが動きます。そのため更新を続ける必要があり、ログイン画面は攻撃の入口になります。更新が月に数回までの会社案内のサイトなら、この仕組みを使わない構成に作り直せます。"
          />

          <StaticSiteDiagram />

          <h3 className="mt-14 text-xl font-bold sm:text-2xl">
            作り直しで変わること
          </h3>
          <dl className="mt-6 grid gap-4 md:grid-cols-2">
            {rebuildPoints.map((point) => (
              <div
                key={point.title}
                className="flex flex-col gap-3 rounded-2xl bg-neutral-50 p-6 sm:flex-row sm:gap-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-neutral-900 shadow-sm ring-1 ring-neutral-200">
                  <point.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-lg font-bold leading-snug sm:pt-1.5">
                    {point.title}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-[1.85] text-neutral-700">
                    {point.body}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <h3 className="mt-14 text-xl font-bold sm:text-2xl">
            作り直しに向くサイト、向かないサイト
          </h3>
          <div className="mt-6 grid overflow-hidden rounded-2xl border border-neutral-200 md:grid-cols-2">
            <div className="bg-emerald-50/70 p-6 sm:p-7">
              <p className="font-bold text-emerald-800">作り直しに向くサイト</p>
              <p className="mt-1 text-[15px] text-neutral-700">
                更新が月に数回までのサイト
              </p>
              <ul className="mt-4 space-y-2">
                {rebuildFit.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-neutral-200 bg-white p-6 sm:p-7 md:border-l md:border-t-0">
              <p className="font-bold">WordPress のままがよいサイト</p>
              <p className="mt-1 text-[15px] text-neutral-700">
                この場合は保守をおすすめします
              </p>
              <ul className="mt-4 space-y-2">
                {rebuildUnfit.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Minus
                      className="h-4 w-4 shrink-0 text-neutral-400"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 text-[15px] leading-[1.9] text-neutral-600">
            作り直しに向くかどうかは無料点検の報告書に記載します。費用はページ数と機能によって変わるため、点検のあとにお見積りします。このページも
            WordPress を使わず、Next.js で作って公開しています。
          </p>
        </div>
      </section>

      {/* 約束とできないこと */}
      <section className="bg-neutral-50 py-16 lg:py-24">
        <div className={container}>
          <SectionHead
            title="ご依頼の前にお伝えしておくこと"
            lead="GMO インターネットは今回の件に便乗した不審なメールや電話への注意を呼びかけています。当社の進め方と、対応できないことを先にお伝えします。"
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-neutral-200 bg-white p-7 sm:p-9">
              <h3 className="text-xl font-bold">お約束すること</h3>
              <dl className="mt-6 space-y-6">
                {promises.map((entry) => (
                  <div key={entry.title} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check
                        className="h-4 w-4"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <dt className="font-bold">{entry.title}</dt>
                      <dd className="mt-1.5 leading-[1.9] text-neutral-700">
                        {entry.body}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-neutral-200 bg-white p-7 sm:p-9">
              <h3 className="text-xl font-bold">対応できないこと</h3>
              <dl className="mt-6 space-y-6">
                {limits.map((entry) => (
                  <div key={entry.title} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-neutral-700">
                      <X
                        className="h-4 w-4"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <dt className="font-bold">{entry.title}</dt>
                      <dd className="mt-1.5 leading-[1.9] text-neutral-700">
                        {entry.body}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 担当者 */}
      <section className="py-16 lg:py-24">
        <div className={container}>
          <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[15rem_1fr] md:gap-12">
            <Image
              src="/images/avatar/masa.jpg"
              alt="株式会社Flow 代表取締役 南 政暢"
              width={416}
              height={416}
              className="w-44 rounded-3xl md:w-full"
            />
            <div>
              <h2 className="text-[1.625rem] font-bold leading-[1.45] tracking-tight [font-feature-settings:'palt'] [word-break:auto-phrase] sm:text-[2rem]">
                <Phrases text="点検から作業まで、|同じエンジニアが担当します" />
              </h2>
              <p className="mt-6 text-lg font-bold">
                南 政暢
                <span className="ml-3 text-sm font-normal text-neutral-600">
                  株式会社Flow 代表取締役
                </span>
              </p>
              <p className="mt-3 leading-[1.9] text-neutral-700">
                10 年以上にわたり、Web
                サービスの設計、開発、運用に携わってきました。2025
                年に株式会社Flow を設立し、企業の Web
                サイトや業務システムの開発と保守を手がけています。
              </p>
              <p className="mt-3 leading-[1.9] text-neutral-700">
                今回の障害ではクライアントのサイトの復元を担当しました。点検の結果のご説明から作業まで、私が直接対応します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* よくある質問 */}
      <section id="faq" className="scroll-mt-16 bg-neutral-50 py-16 lg:py-24">
        <div className={container}>
          <SectionHead title="よくある質問" />
          <div className="mx-auto max-w-3xl space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-neutral-200 bg-white"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-5 font-bold leading-relaxed focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-neutral-500 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-6 pb-6 leading-[1.9] text-neutral-700">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 申し込み */}
      <section
        id="inspection"
        className="relative scroll-mt-16 overflow-hidden bg-neutral-950 py-16 text-white lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-sky-500/[0.15] blur-3xl"
        />
        <div
          className={`${container} relative grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14`}
        >
          <div className="self-start lg:sticky lg:top-24">
            <h2 className="text-[1.75rem] font-bold leading-[1.4] tracking-tight [font-feature-settings:'palt'] [word-break:auto-phrase] sm:text-4xl">
              無料点検のお申し込み
            </h2>
            <p className="mt-5 leading-[1.9] text-neutral-300">
              送信から 1 営業日以内に受付の確認を、3
              営業日以内に報告書をメールでお送りします。
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-neutral-100">
              {[
                'パスワードやログイン情報は不要です',
                '報告書だけの利用でも構いません',
                '法人・団体のサイトが対象です',
              ].map((text) => (
                <li key={text} className="flex items-center gap-2.5">
                  <Check
                    className="h-4 w-4 shrink-0 text-sky-400"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-sm font-bold text-neutral-200">運営会社</h3>
              <dl className="mt-4 grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-2.5 text-sm leading-relaxed">
                <dt className="text-neutral-400">会社名</dt>
                <dd>株式会社Flow</dd>
                <dt className="text-neutral-400">代表</dt>
                <dd>南 政暢</dd>
                <dt className="text-neutral-400">設立</dt>
                <dd>2025 年 6 月</dd>
                <dt className="text-neutral-400">所在地</dt>
                <dd>
                  〒150-0021
                  <br />
                  東京都渋谷区恵比寿西 2 丁目 4 番 8 号 ウィンド恵比寿ビル 8F
                </dd>
                <dt className="text-neutral-400">事業</dt>
                <dd>Web サイト・業務システムの開発と保守</dd>
                <dt className="text-neutral-400">連絡先</dt>
                <dd>hello@flow-inc.ai</dd>
              </dl>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 text-neutral-900 shadow-[0_30px_80px_-20px_rgba(14,165,233,0.35)] sm:p-9">
            <InspectionForm />
          </div>
        </div>
      </section>

      <StickyCta />
    </>
  )
}
