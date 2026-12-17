import {
  Archive,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Database,
  GitBranch,
  Globe,
  PencilLine,
  Route,
  Server,
  Users,
} from 'lucide-react'
import { cn } from '@/lib/utils'

function Node({
  icon: Icon,
  label,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-2 py-3 text-center',
        className
      )}
    >
      <Icon className="h-5 w-5 text-neutral-700" />
      <span className="whitespace-nowrap text-xs font-bold sm:text-sm">
        {label}
      </span>
    </div>
  )
}

export function StructureDiagram({
  stacked = false,
  separatedLabel = '保守で整える構成',
}: {
  stacked?: boolean
  separatedLabel?: string
}) {
  return (
    <div className={cn('grid gap-6', !stacked && 'lg:grid-cols-2')}>
      <figure className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
        <figcaption className="flex items-center justify-between gap-3">
          <span className="text-lg font-bold">よくある構成</span>
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
            止まると何もできない
          </span>
        </figcaption>
        <div className="mt-6 rounded-2xl border-2 border-dashed border-red-300 bg-red-50/60 p-4">
          <p className="text-xs font-bold text-red-700">サーバー会社 1 社</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Node icon={Globe} label="サイト" />
            <Node icon={Route} label="DNS" />
            <Node icon={Archive} label="バックアップ" />
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-neutral-700">
          サーバー会社が止まると、案内ページを出すことも、バックアップを取り出すこともできません。再開を待つしかなくなります。
        </p>
      </figure>

      <figure className="rounded-2xl border border-neutral-900 bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)] sm:p-8">
        <figcaption className="flex items-center justify-between gap-3">
          <span className="text-lg font-bold">{separatedLabel}</span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            止まっても戻せる
          </span>
        </figcaption>
        <div className="mt-6 grid grid-cols-3 gap-2">
          {[
            { company: 'サーバー会社', icon: Globe, label: 'サイト' },
            { company: 'DNS の会社', icon: Route, label: 'DNS' },
            { company: '保存先の会社', icon: Archive, label: 'バックアップ' },
          ].map((part) => (
            <div
              key={part.label}
              className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 p-2 sm:p-3"
            >
              <p className="whitespace-nowrap text-[11px] font-bold text-emerald-700 sm:text-xs">
                {part.company}
              </p>
              <Node icon={part.icon} label={part.label} className="mt-2" />
            </div>
          ))}
        </div>
        <p className="mt-5 leading-relaxed text-neutral-700">
          サーバー会社が止まっても、DNS
          を切り替えて案内ページを出し、外に置いたバックアップから別のサーバーへ復元できます。
        </p>
      </figure>
    </div>
  )
}

function Box({
  title,
  lines,
  tone,
  icon: Icon,
}: {
  title: string
  lines: string[]
  tone: 'warn' | 'good' | 'plain'
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <div
      className={cn(
        'min-w-0 flex-1 rounded-xl border p-4 sm:p-5',
        tone === 'warn' && 'border-amber-400/40 bg-amber-400/10',
        tone === 'good' && 'border-sky-400/40 bg-sky-400/10',
        tone === 'plain' && 'border-white/[0.15] bg-white/5'
      )}
    >
      <p className="flex items-center gap-2 text-sm font-bold text-white">
        <Icon className="h-4 w-4 shrink-0" />
        {title}
      </p>
      <ul className="mt-2 space-y-0.5 font-mono text-[12px] leading-relaxed text-neutral-300">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

function Arrow({ label, reverse }: { label?: string; reverse?: boolean }) {
  const Vertical = reverse ? ArrowUp : ArrowDown
  const Horizontal = reverse ? ArrowLeft : ArrowRight
  return (
    <div className="flex shrink-0 items-center justify-center gap-1 py-1 text-neutral-400 md:flex-col md:px-1 md:py-0">
      <Vertical className="h-4 w-4 md:hidden" aria-hidden="true" />
      <Horizontal className="hidden h-4 w-4 md:block" aria-hidden="true" />
      {label && <span className="text-[11px]">{label}</span>}
    </div>
  )
}

export function StaticSiteDiagram() {
  return (
    <div className="rounded-3xl bg-neutral-950 p-5 text-white sm:p-8">
      <div className="grid gap-8 divide-y divide-white/10 [&>figure+figure]:pt-8">
        <figure>
          <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="whitespace-nowrap text-base font-bold">
              WordPress の構成
            </span>
            <span className="rounded-full bg-amber-400/[0.15] px-2.5 py-0.5 text-xs font-bold text-amber-300">
              開くたびにプログラムが動く
            </span>
          </figcaption>
          <div className="mt-4 flex flex-col md:flex-row md:items-stretch">
            <Box
              icon={Users}
              title="閲覧者"
              lines={['ページを開く']}
              tone="plain"
            />
            <Arrow />
            <Box
              icon={Server}
              title="レンタルサーバー"
              lines={[
                'WordPress 本体 (PHP)',
                'プラグイン、テーマ',
                'ログイン画面',
              ]}
              tone="warn"
            />
            <Arrow />
            <Box
              icon={Database}
              title="データベース"
              lines={['記事、設定', '問い合わせの履歴']}
              tone="warn"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            本体、プラグイン、テーマのそれぞれに更新が必要です。ログイン画面とデータベースがインターネットから届く場所にあります。
          </p>
        </figure>

        <figure>
          <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="whitespace-nowrap text-base font-bold">
              作り直したあとの構成
            </span>
            <span className="rounded-full bg-sky-400/[0.15] px-2.5 py-0.5 text-xs font-bold text-sky-300">
              書き出し済みのファイルを配るだけ
            </span>
          </figcaption>
          <div className="mt-4 flex flex-col md:flex-row md:items-stretch">
            <Box
              icon={Users}
              title="閲覧者"
              lines={['ページを開く']}
              tone="plain"
            />
            <Arrow />
            <Box
              icon={Globe}
              title="CDN"
              lines={['HTML、CSS、画像', 'プログラムなし', 'データベースなし']}
              tone="good"
            />
            <Arrow label="公開" reverse />
            <Box
              icon={GitBranch}
              title="GitHub"
              lines={['ソースコード', '変更の履歴', 'お客様の名義']}
              tone="good"
            />
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-neutral-300">
            <PencilLine
              className="mt-1 h-4 w-4 shrink-0 text-sky-300"
              aria-hidden="true"
            />
            お知らせなどの更新は別に用意する管理画面から行います。更新すると、ページが自動で書き出し直されます。
          </p>
        </figure>
      </div>
    </div>
  )
}
