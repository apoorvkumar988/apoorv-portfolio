'use client'

import { useRef, useEffect, useState } from 'react'
import type { Metric } from '@/content/projects'

function AnimatedValue({ value, inView }: { value: string; inView: boolean }) {
  const [display, setDisplay] = useState(value)
  const numMatch = value.match(/([+-]?)(\d+)(.*)/)

  useEffect(() => {
    if (!inView || !numMatch) return
    const prefix = numMatch[1]
    const target = parseInt(numMatch[2])
    const suffix = numMatch[3]
    let current = 0
    const duration = 1200
    const steps = 30
    const increment = target / steps
    const interval = duration / steps

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        current = target
        clearInterval(timer)
      }
      setDisplay(`${prefix}${Math.round(current)}${suffix}`)
    }, interval)

    return () => clearInterval(timer)
  }, [inView, numMatch])

  return <>{display}</>
}

export default function MetricsBar({ metrics }: { metrics: Metric[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 md:p-8 rounded-2xl bg-surface border border-border"
    >
      {metrics.map((metric) => (
        <div key={metric.label}>
          <p className="text-3xl md:text-4xl font-semibold text-accent">
            <AnimatedValue value={metric.value} inView={inView} />
          </p>
          <p className="text-sm text-muted mt-2">{metric.label}</p>
          {metric.context && (
            <p className="text-xs text-muted-light mt-1 italic">{metric.context}</p>
          )}
        </div>
      ))}
    </div>
  )
}
