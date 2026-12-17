'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

// スマートフォンで、最初の申し込みボタンが画面から外れてからフォームに着くまでの間だけ出す
export function StickyCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero-cta')
    const form = document.getElementById('inspection')
    if (!hero || !form) return

    let heroInView = true
    let formInView = false
    const update = () => setVisible(!heroInView && !formInView)

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) heroInView = entry.isIntersecting
        if (entry.target === form) formInView = entry.isIntersecting
      }
      update()
    })
    observer.observe(hero)
    observer.observe(form)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 p-3 backdrop-blur transition-transform duration-200 md:hidden',
        visible ? 'translate-y-0' : 'translate-y-full'
      )}
      aria-hidden={!visible}
    >
      <a
        href="#inspection"
        tabIndex={visible ? 0 : -1}
        className="block rounded-lg bg-blue-600 py-3.5 text-center font-bold text-white"
      >
        無料点検を申し込む
      </a>
    </div>
  )
}
