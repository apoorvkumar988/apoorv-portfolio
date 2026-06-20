'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { projects } from '@/content/projects'

const statusColors: Record<string, string> = {
  live: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  experiment: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  pilot: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  past: 'bg-gray-100 text-gray-600 dark:bg-gray-800/30 dark:text-gray-400',
}

const statusLabels: Record<string, string> = {
  live: 'Live',
  experiment: 'In Experimentation',
  pilot: 'Pilot',
  past: 'Past',
}

const featured = projects.slice(0, 4)

export default function FeaturedProjects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="work" className="py-24" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="text-sm font-mono text-accent mb-3 uppercase tracking-wide">Selected Work</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Featured projects
            </h2>
          </div>
          <Link
            href="/work"
            className="text-sm text-accent hover:text-accent-hover transition-colors font-medium"
          >
            View all projects &rarr;
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/work/${project.id}`} className="block group">
                <div className="p-6 md:p-8 rounded-2xl border border-border bg-surface-elevated hover:border-accent/30 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-muted">{project.company}</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[project.status]}`}>
                      {statusLabels[project.status]}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-muted leading-relaxed mb-6">
                    {project.hook}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.category.map((cat) => (
                      <span
                        key={cat}
                        className="text-xs px-2.5 py-1 rounded-full bg-accent-light text-accent font-medium"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    {project.metrics.slice(0, 2).map((metric) => (
                      <div key={metric.label}>
                        <p className="text-2xl font-semibold text-foreground">{metric.value}</p>
                        <p className="text-xs text-muted mt-1">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
