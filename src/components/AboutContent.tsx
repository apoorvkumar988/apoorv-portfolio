'use client'

import { motion } from 'framer-motion'

const timeline = [
  {
    period: '2016 – 2020',
    title: 'B.Tech, IIT (BHU) Varanasi',
    description: 'CGPA 8.59/10',
  },
  {
    period: 'Jan – Jul 2021',
    title: 'Product Analyst, Zunroof Tech',
    description: 'Built a regional-language chatbot and worked on consumer solar product experiences.',
  },
  {
    period: 'Aug 2021 – Oct 2025',
    title: 'PM → Senior GM, CARS24',
    description: 'Led the 0→1 launch in Thailand. Built consumer marketplace, fintech, CRM, and pricing/risk products. Grew from PM to Senior GM with 5+ direct reports.',
  },
  {
    period: 'Nov 2025 – Present',
    title: 'Senior PM, Nykaa Fashion',
    description: 'Own the AI-native personalisation charter — GenAI (virtual try-on, look generation, AI video), ML ranking (DLRM+DHEN, contextual bandits), and discovery systems at 50M MAU.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function AboutContent() {
  return (
    <motion.div initial="hidden" animate="visible">
      <motion.div custom={0} variants={fadeUp}>
        <p className="text-sm font-mono text-accent mb-3 uppercase tracking-wide">About</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-8">
          Apoorv Kumar
        </h1>
      </motion.div>

      <motion.div custom={1} variants={fadeUp} className="mb-12">
        <p className="text-xl text-foreground/90 leading-relaxed mb-6">
          I build consumer AI and personalisation products for platforms used by tens of millions of people. My work sits at the intersection of product strategy, AI/ML systems, and measurable business outcomes.
        </p>
        <p className="text-lg text-muted leading-relaxed mb-6">
          At Nykaa Fashion (50M MAU), I own the AI-native personalisation charter across homepage, product pages, and feed — leading a 15+ person cross-functional organisation across engineering, data science, design, and analytics. I&apos;ve shipped a portfolio of GenAI and ML ranking products: a virtual try-on built on Gemini/VTO, an AI look-generation engine using a hybrid retrieval-augmented pipeline, an infinite product feed on DLRM+DHEN learning-to-rank, and a Thompson-sampling contextual bandit for homepage ranking.
        </p>
        <p className="text-lg text-muted leading-relaxed">
          Before Nykaa, I spent nearly four years at CARS24, growing from PM to Senior GM. I led the 0→1 international launch in Thailand, built ML recommendations, fintech and affordability products, pricing and risk models, and an omni-channel CRM stack. The common thread across everything I&apos;ve built: ambiguous problems where AI and product judgment translate into real user value and business results.
        </p>
      </motion.div>

      {/* Career Timeline */}
      <motion.div custom={2} variants={fadeUp} className="mb-16">
        <h2 className="text-2xl font-semibold mb-8">Timeline</h2>
        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
          <div className="flex flex-col gap-8">
            {timeline.map((item, i) => (
              <motion.div
                key={item.period}
                custom={3 + i}
                variants={fadeUp}
                className="relative pl-8"
              >
                <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full bg-surface-elevated border-2 border-accent" />
                <p className="text-xs font-mono text-accent mb-1">{item.period}</p>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* What I'm looking for */}
      <motion.div custom={7} variants={fadeUp} className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">What drives me</h2>
        <p className="text-lg text-muted leading-relaxed">
          I like ambiguous 0→1 and 1→100 charters where AI and ML translate into real user discovery, consideration, conversion, and revenue. I work end-to-end: from product strategy and model approach to eval frameworks, experimentation, and launch. The most interesting problems are the ones where you need both technical depth and product judgment to make the right tradeoffs.
        </p>
      </motion.div>

      {/* Contact */}
      <motion.div custom={8} variants={fadeUp} className="p-8 rounded-2xl bg-surface border border-border">
        <h2 className="text-xl font-semibold mb-4">Get in touch</h2>
        <div className="flex flex-col gap-3">
          <a
            href="https://linkedin.com/in/apoorv-kumar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent-hover transition-colors"
          >
            linkedin.com/in/apoorv-kumar
          </a>
          <a
            href="mailto:apoorv.kumar.civ16@itbhu.ac.in"
            className="text-accent hover:text-accent-hover transition-colors"
          >
            apoorv.kumar.civ16@itbhu.ac.in
          </a>
          <a
            href="/Apoorv_Kumar_Resume.pdf"
            className="text-accent hover:text-accent-hover transition-colors"
          >
            Download Resume (PDF)
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}
