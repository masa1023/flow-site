'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const EVENTS = [
  {
    date: '12 月 12 日 19:50',
    title: '不正アクセスを検知',
    body: 'GMO インターネットがサーバーへの不正アクセスを検知しました。',
    rail: 'bg-neutral-300',
    dot: 'bg-neutral-400',
  },
  {
    date: '12 月 13 日 13:20',
    title: '全サーバーを停止',
    body: 'サイトが表示されず、管理画面にも入れない状態になりました。',
    rail: 'bg-red-500',
    dot: 'bg-red-500',
  },
  {
    date: '12 月 17 日 8:00 〜 20 日 15:30',
    title: '全サーバーを再開',
    body: 'データは 12 月 12 日 6:00 より前のバックアップの内容に戻りました。',
    rail: 'bg-sky-500',
    dot: 'bg-sky-500',
  },
  {
    date: '再開の連絡を受けたあと',
    title: '利用者側の作業',
    body: '表示の確認や設定の変更はサーバーを使っている各社で行います。',
    rail: 'bg-blue-600',
    dot: 'bg-blue-600',
    current: true,
  },
]

export function OutageTimeline() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.ol
      className="grid gap-0 md:grid-cols-4"
      initial={reduceMotion ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, margin: '-80px' }}
    >
      {EVENTS.map((event, index) => (
        <li
          key={event.title}
          className="relative grid grid-cols-[1.25rem_1fr] gap-x-4 pb-8 last:pb-0 md:block md:pb-0 md:pr-6"
        >
          {/* スマートフォンは縦、PC は横に線を引く */}
          <div className="relative md:mb-5 md:h-3">
            <motion.span
              aria-hidden="true"
              className={cn(
                'absolute left-[0.4rem] top-3 h-full w-1 origin-top rounded-full md:left-0 md:top-1 md:h-1 md:w-full md:origin-left',
                event.rail,
                index === EVENTS.length - 1 && 'hidden md:block'
              )}
              variants={{
                hidden: { scaleX: 0, scaleY: 0 },
                shown: {
                  scaleX: 1,
                  scaleY: 1,
                  transition: { duration: 0.5, delay: index * 0.35 },
                },
              }}
            />
            <span
              aria-hidden="true"
              className={cn(
                'absolute left-0 top-1.5 h-4 w-4 rounded-full border-[3px] border-white md:-top-0.5',
                event.dot
              )}
            />
          </div>
          <div
            className={cn(
              event.current &&
                'rounded-xl border border-blue-200 bg-blue-50 p-4 md:-ml-1'
            )}
          >
            <p
              className={cn(
                'text-[13px] font-medium tabular-nums',
                event.current ? 'text-blue-700' : 'text-neutral-500'
              )}
            >
              {event.date}
            </p>
            <p className="mt-1 text-lg font-bold leading-snug">{event.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
              {event.body}
            </p>
          </div>
        </li>
      ))}
    </motion.ol>
  )
}
