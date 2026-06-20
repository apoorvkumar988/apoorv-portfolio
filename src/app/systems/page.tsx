import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import SystemsContent from '@/components/SystemsContent'

export const metadata = {
  title: 'Systems & Playbook — Apoorv Kumar',
  description: 'How I build AI products: operating model, metrics stack, and PM strength map.',
}

export default function SystemsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm font-mono text-accent mb-3 uppercase tracking-wide">Playbook</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
            Systems & Operating Model
          </h1>
          <p className="text-lg text-muted max-w-2xl mb-20">
            How I approach AI product problems — from framing to launch to iteration. The frameworks, metrics, and mental models that shape how I build.
          </p>
          <SystemsContent />
        </div>
      </main>
      <Footer />
    </>
  )
}
