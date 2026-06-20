import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WorkGrid from '@/components/WorkGrid'

export const metadata = {
  title: 'Work — Apoorv Kumar',
  description: 'Selected projects in consumer AI, GenAI, recommendation systems, and marketplace growth.',
}

export default function WorkPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm font-mono text-accent mb-3 uppercase tracking-wide">Portfolio</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
            Selected Work
          </h1>
          <p className="text-lg text-muted max-w-2xl mb-16">
            Projects spanning GenAI commerce, recommendation systems, personalisation, marketplace growth, and fintech — from Nykaa Fashion and CARS24.
          </p>
          <WorkGrid />
        </div>
      </main>
      <Footer />
    </>
  )
}
