'use client'

import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Waves } from 'lucide-react'
import { cn } from '@/lib/utils'

type Status = '正常' | '注意' | '要対応'

const ROWS: { item: string; detail: string; status: Status }[] = [
  {
    item: '全ページの表示',
    detail: '128 ページ中 2 ページでエラー',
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

const STATUS_STYLE: Record<Status, { pill: string; dot: string }> = {
  正常: { pill: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  注意: { pill: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
  要対応: { pill: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
}

const STEP_MS = 420
const START_DELAY_MS = 600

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
    <figure className="relative mx-auto w-full max-w-[30rem]">
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -bottom-4 top-6 rounded-2xl bg-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-3 -bottom-2 top-3 rounded-2xl bg-white/20"
      />
      <div className="relative overflow-hidden rounded-2xl bg-white text-neutral-900 shadow-[0_30px_80px_-20px_rgba(14,165,233,0.45)]">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 text-white">
              <Waves className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[15px] font-bold leading-tight">
                サイト点検報告書
              </p>
              <p className="text-xs text-neutral-500">
                株式会社サンプル商事 / example.co.jp
              </p>
            </div>
          </div>
          <span className="rounded-full border border-neutral-300 px-2.5 py-0.5 text-xs text-neutral-600">
            見本
          </span>
        </div>

        <ul aria-label="点検結果の見本" className="divide-y divide-neutral-100">
          {ROWS.map((row, index) => {
            const shown = index < resolved
            const style = STATUS_STYLE[row.status]
            return (
              <li
                key={row.item}
                className="grid grid-cols-[1fr_auto] items-center gap-x-3 px-5 py-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold">{row.item}</p>
                  <p
                    className={cn(
                      'text-[13px] leading-snug text-neutral-500 transition-opacity duration-300',
                      shown ? 'opacity-100' : 'opacity-0'
                    )}
                  >
                    {row.detail}
                  </p>
                </div>
                <span
                  className={cn(
                    'flex w-[5rem] items-center justify-center gap-1.5 rounded-full py-1 text-xs font-bold transition-colors duration-300',
                    shown ? style.pill : 'bg-neutral-100 text-neutral-500'
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-1.5 w-1.5 rounded-full transition-colors duration-300',
                      shown ? style.dot : 'bg-neutral-400'
                    )}
                  />
                  {shown ? row.status : '確認中'}
                </span>
              </li>
            )
          })}
        </ul>

        <div
          className={cn(
            'flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-neutral-200 bg-neutral-50 px-5 py-3.5 text-[13px] transition-opacity duration-500',
            finished ? 'opacity-100' : 'opacity-0'
          )}
        >
          <span className="font-bold text-red-700">
            要対応 {count('要対応')} 件
          </span>
          <span className="font-bold text-amber-700">
            注意 {count('注意')} 件
          </span>
          <span className="font-bold text-emerald-700">
            正常 {count('正常')} 件
          </span>
          <span className="w-full text-neutral-600">
            項目ごとに直し方を書いてお渡しします。
          </span>
        </div>
      </div>
      <figcaption className="sr-only">
        無料点検でお渡しする報告書の見本。内容は架空の会社のものです。
      </figcaption>
    </figure>
  )
}
