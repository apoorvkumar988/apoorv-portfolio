import { notFound } from 'next/navigation'
import { projects, getProjectById } from '@/content/projects'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import MetricsBar from '@/components/case-study/MetricsBar'
import ProjectVisual from '@/components/case-study/ProjectVisual'
import StickyNav from '@/components/case-study/StickyNav'
import Link from 'next/link'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }))
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const project = getProjectById(slug)
    if (!project) return { title: 'Not Found' }
    return {
      title: `${project.title} — Apoorv Kumar`,
      description: project.hook,
    }
  })
}

const statusColors: Record<string, string> = {
  live: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  experiment: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  pilot: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  past: 'bg-gray-100 text-gray-600 dark:bg-gray-800/30 dark:text-gray-400',
}

const statusLabels: Record<string, string> = {
  live: 'Live in Production',
  experiment: 'In Experimentation',
  pilot: 'Pilot',
  past: 'Completed',
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectById(slug)

  if (!project) notFound()

  const currentIndex = projects.findIndex((p) => p.id === slug)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <>
      <Navigation />
      <StickyNav />
      <main className="pt-28 pb-24">
        <article className="max-w-3xl mx-auto px-6">
          {/* Back link */}
          <Link
            href="/work"
            className="inline-flex items-center text-sm text-muted hover:text-foreground transition-colors mb-8"
          >
            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M15 19l-7-7 7-7" />
            </svg>
            All projects
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-sm font-mono text-accent">{project.company}</span>
              <span className="text-border">|</span>
              <span className="text-sm text-muted">{project.period}</span>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[project.status]}`}>
                {statusLabels[project.status]}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6">
              {project.title}
            </h1>

            <p className="text-xl md:text-2xl text-muted leading-relaxed font-light">
              {project.hook}
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {project.category.map((cat) => (
                <span key={cat} className="text-xs px-3 py-1.5 rounded-full bg-accent-light text-accent font-medium">
                  {cat}
                </span>
              ))}
            </div>
          </header>

          {/* Metrics */}
          <MetricsBar metrics={project.metrics} />

          {/* Visual */}
          <ProjectVisual projectId={project.id} />

          {/* Sections */}
          <section id="problem" className="mb-16 scroll-mt-24">
            <h2 className="text-xs font-mono text-accent uppercase tracking-wide mb-4">The Problem</h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              {project.sections.problem}
            </p>
          </section>

          <section id="approach" className="mb-16 scroll-mt-24">
            <h2 className="text-xs font-mono text-accent uppercase tracking-wide mb-4">Approach</h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              {project.sections.approach}
            </p>
          </section>

          <section id="execution" className="mb-16 scroll-mt-24">
            <h2 className="text-xs font-mono text-accent uppercase tracking-wide mb-4">Execution</h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              {project.sections.execution}
            </p>
          </section>

          <section id="impact" className="mb-16 scroll-mt-24">
            <h2 className="text-xs font-mono text-accent uppercase tracking-wide mb-4">Impact</h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              {project.sections.impact}
            </p>
          </section>

          <section id="judgment" className="mb-16 scroll-mt-24">
            <h2 className="text-xs font-mono text-accent uppercase tracking-wide mb-4">Product Judgment</h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              {project.sections.judgment}
            </p>
          </section>

          {/* Next project */}
          <div className="mt-20 pt-8 border-t border-border">
            <p className="text-xs font-mono text-muted uppercase tracking-wide mb-4">Next Project</p>
            <Link
              href={`/work/${nextProject.id}`}
              className="group flex items-center justify-between"
            >
              <div>
                <h3 className="text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
                  {nextProject.title}
                </h3>
                <p className="text-sm text-muted mt-1">{nextProject.company}</p>
              </div>
              <svg className="w-6 h-6 text-muted group-hover:text-accent group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
