import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery'

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Explore our gallery of luxury sculptural cakes, wedding masterpieces, pastries and corporate creations.',
}

export default function PortfolioPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Our Work"
        title="A Gallery of Edible Art"
        description="Every cake is a one-of-a-kind sculpture, hand-crafted with obsessive attention to detail. Browse our signature creations."
      />
      <PortfolioGallery />
    </main>
  )
}
