'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p
            custom={0}
            variants={fadeUp}
            className="text-sm font-mono text-accent mb-6 tracking-wide uppercase"
          >
            AI Product Leader
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight text-foreground mb-8"
          >
            I build AI products that turn discovery, personalisation, and marketplace complexity into{' '}
            <span className="gradient-text">measurable growth</span>.
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-lg md:text-xl text-muted max-w-2xl mb-4 leading-relaxed"
          >
            Senior Product Manager at Nykaa Fashion — shipping GenAI, recommendation systems, and contextual ranking to 50M monthly users.
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            className="text-base text-muted-light max-w-2xl mb-10"
          >
            Previously at CARS24, scaling consumer marketplace products across India and Thailand. IIT BHU.
          </motion.p>

          <motion.div
            custom={4}
            variants={fadeUp}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#work"
              className="inline-flex items-center px-6 py-3 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent-hover transition-colors"
            >
              View my work
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a
              href="/Apoorv_Kumar_Resume.pdf"
              className="inline-flex items-center px-6 py-3 border border-border text-foreground rounded-full text-sm font-medium hover:border-accent hover:text-accent transition-colors"
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-20 flex flex-wrap gap-x-8 gap-y-3 text-xs font-mono text-muted-light uppercase tracking-wider"
        >
          <span>GenAI</span>
          <span className="text-border">|</span>
          <span>Recommendation &amp; Ranking</span>
          <span className="text-border">|</span>
          <span>Personalisation</span>
          <span className="text-border">|</span>
          <span>Marketplace Growth</span>
          <span className="text-border">|</span>
          <span>Fintech</span>
        </motion.div>
      </div>
    </section>
  )
}
