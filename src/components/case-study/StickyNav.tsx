'use client'

import { useEffect, useState } from 'react'

const sections = [
  { id: 'problem', label: 'Problem' },
  { id: 'approach', label: 'Approach' },
  { id: 'execution', label: 'Execution' },
  { id: 'impact', label: 'Impact' },
  { id: 'judgment', label: 'Judgment' },
]

export default function StickyNav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px' }
    )

    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Desktop sticky side nav */}
      <nav className="hidden lg:block fixed left-8 top-1/2 -translate-y-1/2 z-40">
        <div className="flex flex-col gap-3">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-xs transition-all duration-200 ${
                active === s.id
                  ? 'text-accent font-medium translate-x-1'
                  : 'text-muted-light hover:text-muted'
              }`}
            >
              <span className={`inline-block w-4 h-px mr-2 transition-all ${
                active === s.id ? 'bg-accent w-6' : 'bg-border'
              }`} />
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile horizontal pills */}
      <div className="lg:hidden sticky top-16 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex gap-1 px-4 py-2 overflow-x-auto no-scrollbar">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-all ${
                active === s.id
                  ? 'bg-accent text-white'
                  : 'bg-surface text-muted hover:text-foreground'
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
