import Navigation from '@/components/Navigation'
import Hero from '@/components/home/Hero'
import WorkMap from '@/components/home/WorkMap'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import OperatingModel from '@/components/home/OperatingModel'
import CTASection from '@/components/home/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <WorkMap />
        <FeaturedProjects />
        <OperatingModel />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
