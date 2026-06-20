'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { projects, categories } from '@/content/projects'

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

export default function WorkGrid() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All'
    ? projects
    : projects.filter((p) => p.category.includes(filter))

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`text-sm px-4 py-2 rounded-full transition-all ${
              filter === cat
                ? 'bg-accent text-white'
                : 'bg-surface text-muted hover:text-foreground border border-border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            layout
          >
            <Link href={`/work/${project.id}`} className="block group">
              <div className="p-6 md:p-8 rounded-2xl border border-border bg-surface-elevated hover:border-accent/30 hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-muted">{project.company}</span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[project.status]}`}>
                    {statusLabels[project.status]}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-muted leading-relaxed mb-6">{project.hook}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.category.map((cat) => (
                    <span key={cat} className="text-xs px-2.5 py-1 rounded-full bg-accent-light text-accent font-medium">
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
    </>
  )
}
