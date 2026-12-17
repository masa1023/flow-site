'use client'

import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

type Status = '正常' | '注意' | '要対応'

const ROWS: { item: string; detail: string; status: Status }[] = [
  {
    item: '全ページの表示',
    detail: '128 ページ中 126 ページが正常。2 ページでエラー',
    status: '要対応',
  },
  {
    item: '画像と PDF',
    detail: '表示されない画像が 3 点',
    status: '要対応',
  },
  {
    item: 'SSL 証明書',
    detail: '有効。期限まで 61 日',
    status: '正常',
  },
  {
    item: 'メールの認証設定',
    detail: 'SPF は設定済み。DMARC が未設定',
    status: '注意',
  },
  {
    item: 'バックアップ',
    detail: 'サーバーの中にだけ保存（ご回答による）',
    status: '要対応',
  },
  {
    item: 'DNS の管理先',
    detail: 'サーバーと同じ会社',
    status: '注意',
  },
]

const STATUS_STYLE: Record<Status, string> = {
  正常: 'border-sc-green text-sc-green bg-sc-green-bg',
  注意: 'border-sc-amber text-sc-amber bg-sc-amber-bg',
  要対応: 'border-sc-red text-sc-red bg-white',
}

const STEP_MS = 420
const START_DELAY_MS = 500

export function ReportPreview() {
  const reduceMotion = useReducedMotion()
  const [done, setDone] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const timers = ROWS.map((_, index) =>
      window.setTimeout(
        () => setDone(index + 1),
        START_DELAY_MS + STEP_MS * (index + 1)
      )
    )
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [reduceMotion])

  const resolved = reduceMotion ? ROWS.length : done
  const finished = resolved >= ROWS.length
  const count = (status: Status) =>
    ROWS.filter((row) => row.status === status).length

  return (
    <figure className="relative">
      <div className="absolute inset-0 translate-x-2 translate-y-2 border border-sc-line bg-sc-band" />
      <div className="relative border border-sc-ink bg-white">
        <div className="flex items-baseline justify-between border-b-2 border-sc-ink px-5 py-3">
          <p className="text-lg font-bold tracking-wide">サイト点検報告書</p>
          <p className="border border-sc-sub px-2 py-0.5 text-xs text-sc-sub">
            見本
          </p>
        </div>

        <dl className="grid grid-cols-[5.5rem_1fr] gap-y-1 border-b border-sc-line px-5 py-3 text-sm">
          <dt className="text-sc-sub">対象</dt>
          <dd>株式会社サンプル商事（example.co.jp）</dd>
          <dt className="text-sc-sub">点検方法</dt>
          <dd>公開ページの読み込みとご回答</dd>
        </dl>

        <ul aria-label="点検結果の見本">
          {ROWS.map((row, index) => {
            const shown = index < resolved
            return (
              <li
                key={row.item}
                className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-b border-sc-line px-5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold">{row.item}</p>
                  <p
                    className={cn(
                      'text-[13px] leading-snug text-sc-sub transition-opacity duration-300',
                      shown ? 'opacity-100' : 'opacity-0'
                    )}
                  >
                    {row.detail}
                  </p>
                </div>
                <span
                  className={cn(
                    'w-[4.25rem] border py-1 text-center text-xs font-bold transition-colors duration-300',
                    shown
                      ? STATUS_STYLE[row.status]
                      : 'border-sc-line bg-white text-sc-sub'
                  )}
                >
                  {shown ? row.status : '確認中'}
                </span>
              </li>
            )
          })}
        </ul>

        <p
          className={cn(
            'px-5 py-3 text-sm transition-opacity duration-500',
            finished ? 'opacity-100' : 'opacity-0'
          )}
        >
          要対応 {count('要対応')} 件、注意 {count('注意')} 件、正常{' '}
          {count('正常')} 件。項目ごとに直し方を書いてお渡しします。
        </p>
      </div>
      <figcaption className="sr-only">
        無料点検でお渡しする報告書の見本。内容は架空の会社のものです。
      </figcaption>
    </figure>
  )
}
