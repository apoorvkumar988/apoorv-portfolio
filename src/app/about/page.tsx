import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import AboutContent from '@/components/AboutContent'

export const metadata = {
  title: 'About — Apoorv Kumar',
  description: 'Senior Product Manager building consumer AI and personalisation systems at marketplace scale. IIT BHU. Nykaa Fashion, ex-CARS24.',
}

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <AboutContent />
        </div>
      </main>
      <Footer />
    </>
  )
}
