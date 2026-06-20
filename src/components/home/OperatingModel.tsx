'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  { label: 'Problem\nFraming', short: 'Problem' },
  { label: 'Data & Model\nApproach', short: 'Model' },
  { label: 'Eval\nDesign', short: 'Evals' },
  { label: 'Experiment-\nation', short: 'Experiment' },
  { label: 'Launch', short: 'Launch' },
  { label: 'Monitor &\nIterate', short: 'Monitor' },
  { label: 'Business\nImpact', short: 'Impact' },
]

export default function OperatingModel() {
  const ref = useRef(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView || !svgRef.current) return
    const path = svgRef.current.querySelector('#loop-path') as SVGPathElement
    if (!path) return
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`
    path.animate(
      [{ strokeDashoffset: `${length}` }, { strokeDashoffset: '0' }],
      { duration: 2000, fill: 'forwards', easing: 'ease-in-out' }
    )
  }, [isInView])

  return (
    <section className="py-24 bg-surface" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="text-sm font-mono text-accent mb-3 uppercase tracking-wide">How I Work</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Operating model
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Desktop: SVG loop */}
          <div className="hidden md:block">
            <svg
              ref={svgRef}
              viewBox="0 0 800 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full"
            >
              <path
                id="loop-path"
                d="M 80 140 C 80 60, 200 60, 200 140 C 200 220, 320 220, 320 140 C 320 60, 440 60, 440 140 C 440 220, 560 220, 560 140 C 560 60, 680 60, 680 140"
                stroke="var(--accent)"
                strokeWidth="2"
                fill="none"
              />
              {/* Loop-back arrow */}
              <path
                d="M 680 140 C 720 140, 740 180, 720 200 C 700 220, 400 240, 100 200 C 80 196, 80 170, 80 140"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.4"
                fill="none"
              />
              {steps.map((step, i) => {
                const x = 80 + i * 100
                const y = 140
                return (
                  <g key={step.short}>
                    <circle
                      cx={x}
                      cy={y}
                      r="28"
                      fill="var(--surface-elevated)"
                      stroke="var(--accent)"
                      strokeWidth="1.5"
                    />
                    <text
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="var(--foreground)"
                      fontSize="9"
                      fontWeight="500"
                      fontFamily="var(--font-sans)"
                    >
                      {step.label.split('\n').map((line, li) => (
                        <tspan key={li} x={x} dy={li === 0 ? '-0.4em' : '1.15em'}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Mobile: vertical steps */}
          <div className="md:hidden flex flex-col gap-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.short}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center text-sm font-mono text-accent font-medium shrink-0">
                  {i + 1}
                </div>
                <span className="text-sm text-foreground font-medium">{step.label.replace('\n', ' ')}</span>
                {i < steps.length - 1 && (
                  <div className="absolute left-[26px] top-[48px] w-px h-3 bg-border" />
                )}
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1, duration: 0.4 }}
              className="flex items-center gap-4 pl-2"
            >
              <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
              </svg>
              <span className="text-xs text-muted font-mono">iterate &amp; loop back</span>
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center text-muted mt-12 text-sm max-w-lg mx-auto"
        >
          Every product starts with a real user problem and ends with a measurable outcome. The loop never fully closes — shipping is the beginning of learning.
        </motion.p>
      </div>
    </section>
  )
}
