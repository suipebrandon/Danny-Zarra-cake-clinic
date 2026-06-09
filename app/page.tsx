import { Hero } from '@/components/home/hero'
import { FeaturedCakes } from '@/components/home/featured-cakes'
import { ServicesPreview } from '@/components/home/services-preview'
import { TrainingBanner } from '@/components/home/training-banner'
import { Testimonials } from '@/components/home/testimonials'
import { HomeCta } from '@/components/home/home-cta'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedCakes />
      <ServicesPreview />
      <TrainingBanner />
      <Testimonials />
      <HomeCta />
    </main>
  )
}
