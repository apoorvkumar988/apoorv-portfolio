'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const loopSteps = [
  { title: 'Problem Framing', desc: 'Start with a real user or business problem. Define success metrics before writing a line of code. Understand constraints: latency, cost, data availability, team capacity.' },
  { title: 'Data & Model Approach', desc: 'Assess what data exists, what models fit, and where the uncertainty is. Choose between heuristics, ML, and LLM-based approaches based on the problem, not the hype.' },
  { title: 'Eval Design', desc: 'Design offline and online evaluation before building. NDCG, Recall@K, Precision@K offline. CTR, CVR, RPI, add-to-cart online. The eval framework is the product spec.' },
  { title: 'Experimentation', desc: 'A/B test with clean holdouts. Measure what matters — not just engagement, but business outcomes. Guard against novelty effects and selection bias.' },
  { title: 'Launch', desc: 'Ship to production with monitoring, fallbacks, and graceful degradation. Launch is the beginning of learning, not the end of building.' },
  { title: 'Monitor & Iterate', desc: 'Watch real-time metrics. Debug regressions. Iterate on model features, strategy layers, and UX based on production signal, not intuition.' },
  { title: 'Business Impact', desc: 'Connect system performance to business outcomes: revenue, conversion, engagement, cost reduction. If you can\'t measure it, you can\'t defend it.' },
]

const offlineMetrics = [
  { name: 'NDCG', desc: 'Normalized Discounted Cumulative Gain — measures ranking quality, weighting top positions more heavily.' },
  { name: 'Recall@K', desc: 'Of all relevant items, how many appear in the top K results?' },
  { name: 'Precision@K', desc: 'Of the top K results shown, how many are actually relevant?' },
]

const onlineMetrics = [
  { name: 'CTR', desc: 'Click-through rate — do users engage with what we surface?' },
  { name: 'CVR', desc: 'Conversion rate — does engagement translate to purchase intent?' },
  { name: 'RPI', desc: 'Revenue per impression — the north star for ranking that aligns with business value.' },
  { name: 'ATC', desc: 'Add-to-cart rate — consideration signal stronger than CTR, weaker than purchase.' },
]

const strengths = [
  { area: 'Consumer AI & Personalisation', detail: 'End-to-end ownership of personalisation surfaces — homepage, product pages, feeds. Translating AI/ML systems into discovery, conversion, and engagement outcomes.' },
  { area: 'GenAI Productisation & Evals', detail: 'Taking LLM and generative AI from demo to production. Model selection, eval pipelines, hallucination control, latency management. Hands-on with prompts, embeddings, RAG.' },
  { area: 'Recommendation & Ranking', detail: 'Learning-to-rank (DLRM, DHEN), contextual bandits (Thompson sampling), candidate generation, reranking, feature engineering, revenue-per-impression optimisation.' },
  { area: 'Marketplace Growth', detail: 'Discovery funnels, monetisation, paid merchandising constraints, funnel optimisation. Balancing user experience with commercial objectives.' },
  { area: 'International 0→1 Launches', detail: 'Building products in new markets from scratch. User research, localisation, MVP scoping, funnel testing, operational product design.' },
  { area: 'Fintech & P&L Ownership', detail: 'Pricing models, risk scoring, reserve frameworks, affordability products (BNPL, EMI), bank/NBFC partnerships. Full-stack commercial ownership.' },
]

export default function SystemsContent() {
  const [activeStep, setActiveStep] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref}>
      {/* AI Product Loop */}
      <section className="mb-24">
        <h2 className="text-2xl font-semibold mb-8">The AI Product Loop</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-2">
            {loopSteps.map((step, i) => (
              <motion.button
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                onClick={() => setActiveStep(i)}
                className={`text-left p-4 rounded-xl transition-all ${
                  activeStep === i
                    ? 'bg-accent-light border border-accent/20'
                    : 'hover:bg-surface border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-medium ${
                    activeStep === i ? 'bg-accent text-white' : 'bg-surface text-muted'
                  }`}>
                    {i + 1}
                  </span>
                  <span className={`font-medium text-sm ${
                    activeStep === i ? 'text-accent' : 'text-foreground'
                  }`}>
                    {step.title}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
          <div className="p-8 rounded-2xl bg-surface-elevated border border-border">
            <h3 className="text-lg font-semibold text-accent mb-4">{loopSteps[activeStep].title}</h3>
            <p className="text-muted leading-relaxed">{loopSteps[activeStep].desc}</p>
            <div className="mt-6 flex items-center gap-2 text-xs text-muted-light font-mono">
              <span>Step {activeStep + 1} of {loopSteps.length}</span>
              {activeStep === loopSteps.length - 1 && (
                <span className="text-accent ml-2">→ loops back to step 1</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Stack */}
      <section className="mb-24">
        <h2 className="text-2xl font-semibold mb-8">Metrics Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-mono text-accent uppercase tracking-wide mb-4">Offline Metrics</h3>
            <div className="flex flex-col gap-3">
              {offlineMetrics.map((m) => (
                <div key={m.name} className="p-4 rounded-xl bg-surface-elevated border border-border">
                  <p className="font-mono text-sm font-semibold text-foreground mb-1">{m.name}</p>
                  <p className="text-sm text-muted">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-mono text-accent uppercase tracking-wide mb-4">Online Metrics</h3>
            <div className="flex flex-col gap-3">
              {onlineMetrics.map((m) => (
                <div key={m.name} className="p-4 rounded-xl bg-surface-elevated border border-border">
                  <p className="font-mono text-sm font-semibold text-foreground mb-1">{m.name}</p>
                  <p className="text-sm text-muted">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PM Strength Map */}
      <section>
        <h2 className="text-2xl font-semibold mb-8">Strength Map</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {strengths.map((s, i) => (
            <motion.div
              key={s.area}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.06, duration: 0.4 }}
              className="p-6 rounded-2xl bg-surface-elevated border border-border hover:border-accent/20 transition-colors"
            >
              <h3 className="font-semibold text-foreground mb-2">{s.area}</h3>
              <p className="text-sm text-muted leading-relaxed">{s.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
