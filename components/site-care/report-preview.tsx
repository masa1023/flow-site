import { cn } from '@/lib/utils'

type Verdict = '要対応' | '注意' | '正常'

const ROWS: { item: string; result: string; verdict: Verdict }[] = [
  {
    item: '全ページの表示',
    result: '128 ページ中 2 ページでエラー',
    verdict: '要対応',
  },
  {
    item: '画像と PDF',
    result: '表示されない画像が 3 点',
    verdict: '要対応',
  },
  {
    item: 'SSL 証明書',
    result: '有効。期限まで 61 日',
    verdict: '正常',
  },
  {
    item: 'メールの認証設定',
    result: 'SPF は設定済み。DMARC が未設定',
    verdict: '注意',
  },
  {
    item: 'バックアップ',
    result: 'サーバーの中にだけ保存（ご回答による）',
    verdict: '要対応',
  },
  {
    item: 'DNS の管理先',
    result: 'サーバーと同じ会社',
    verdict: '注意',
  },
]

const VERDICT_STYLE: Record<Verdict, string> = {
  要対応: 'border-red-300 bg-red-50 text-red-700',
  注意: 'border-amber-300 bg-amber-50 text-amber-800',
  正常: 'border-emerald-300 bg-emerald-50 text-emerald-700',
}

const VERDICTS: Verdict[] = ['要対応', '注意', '正常']

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-l-[3px] border-neutral-900 pl-2 text-[13px] font-bold leading-none">
      {children}
    </p>
  )
}

export function ReportPreview() {
  const count = (verdict: Verdict) =>
    ROWS.filter((row) => row.verdict === verdict).length

  return (
    <figure className="relative mx-auto w-full max-w-[21rem] lg:max-w-[26rem]">
      <div
        aria-hidden="true"
        className="absolute inset-x-8 bottom-0 top-12 rounded-full bg-sky-500/30 blur-3xl"
      />
      {/* 1 ページ目の上半分だけを見せ、下は背景に溶かす */}
      <div className="relative max-h-[21rem] overflow-hidden pb-2 pr-4 pt-1 [-webkit-mask-image:linear-gradient(to_bottom,#000_68%,transparent)] [mask-image:linear-gradient(to_bottom,#000_68%,transparent)] lg:max-h-[33rem]">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rotate-[1.6deg] rounded-[3px] bg-neutral-300"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-[0.8deg] rounded-[3px] bg-neutral-100"
          />

          <div className="relative rounded-[3px] bg-white px-5 pb-4 pt-6 text-neutral-900 sm:px-7 sm:pt-7">
            <div className="flex items-start justify-between">
              <span
                aria-hidden="true"
                className="-ml-1 -mt-1 -rotate-[6deg] rounded-[4px] border-2 border-red-500/80 py-0.5 pl-2.5 pr-1.5 text-sm font-bold tracking-[0.25em] text-red-600/90"
              >
                見本
              </span>
              <p className="text-xs text-neutral-600">2027 年 1 月 12 日</p>
            </div>
            <p className="mt-3 text-sm">
              <span className="border-b border-neutral-900 pb-0.5">
                株式会社サンプル商事 御中
              </span>
            </p>
            <p className="mt-1 text-right text-xs text-neutral-700">
              株式会社Flow
            </p>

            <p className="mt-5 text-center text-xl font-bold tracking-[0.18em] sm:text-[22px]">
              サイト点検報告書
            </p>

            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-y border-neutral-300 py-2.5 text-xs">
              <dt className="text-neutral-500">対象サイト</dt>
              <dd className="break-all">https://www.example.co.jp/</dd>
              <dt className="text-neutral-500">点検の範囲</dt>
              <dd>公開されている 128 ページ</dd>
            </dl>

            <div className="mt-5">
              <SectionTitle>1. 結果の概要</SectionTitle>
              <p className="mt-2 text-xs leading-relaxed">
                6 項目を点検し、3
                項目で対応が必要でした。優先して直すのはエラーになっている 2
                ページです。
              </p>
              <dl className="mt-2.5 grid grid-cols-3 border border-neutral-300 text-center">
                {VERDICTS.map((verdict) => (
                  <div
                    key={verdict}
                    className="border-l border-neutral-300 first:border-l-0"
                  >
                    <dt className="border-b border-neutral-300 bg-neutral-100 py-1 text-[11px] text-neutral-600">
                      {verdict}
                    </dt>
                    <dd className="py-1 text-base font-bold tabular-nums">
                      {count(verdict)}
                      <span className="ml-0.5 text-[11px] font-normal">
                        項目
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5">
              <SectionTitle>2. 項目別の結果</SectionTitle>
              <table className="mt-2.5 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-neutral-100 text-[11px] text-neutral-600">
                    <th className="border border-neutral-300 px-2 py-1 font-normal">
                      項目
                    </th>
                    <th className="border border-neutral-300 px-2 py-1 font-normal">
                      結果
                    </th>
                    <th className="border border-neutral-300 px-1 py-1 text-center font-normal">
                      判定
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row.item}>
                      <th className="whitespace-nowrap border border-neutral-300 px-2 py-1.5 font-bold">
                        {row.item}
                      </th>
                      <td className="border border-neutral-300 px-2 py-1.5 leading-snug">
                        {row.result}
                      </td>
                      <td className="border border-neutral-300 px-1 py-1.5 text-center">
                        <span
                          className={cn(
                            'inline-block w-[3.4em] whitespace-nowrap rounded-[2px] border py-px text-[11px] font-bold',
                            VERDICT_STYLE[row.verdict]
                          )}
                        >
                          {row.verdict}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-neutral-600">
              項目ごとの原因と直し方は 2 ページ以降に記載しています。
            </p>
            <p className="mt-3 border-t border-neutral-200 pt-2 text-center text-[11px] tabular-nums text-neutral-500">
              1 / 6
            </p>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        無料点検でお渡しする報告書の見本。内容は架空の会社のものです。
      </figcaption>
    </figure>
  )
}
