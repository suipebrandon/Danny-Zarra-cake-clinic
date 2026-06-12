import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Cake, Cookie, GraduationCap, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Custom luxury cakes, fine pastries, event decor and room surprises, plus professional cake training.',
}

const ICONS = {
  cake: Cake,
  cookie: Cookie,
  sparkles: Sparkles,
  graduation: GraduationCap,
} as const

const DETAILED = [
  {
    icon: 'cake' as const,
    title: 'Custom Cakes & Sculptures',
    image: '/realimages/Creative Cakes/caketower.webp',
    text: 'From elegant tiered wedding cakes to gravity-defying sculptural pieces — dress cakes, mansion cakes, bottle cakes and character creations. If you can dream it, we can craft it.',
    cta: { label: 'Order a Cake', href: '/order' },
  },
  {
    icon: 'cookie' as const,
    title: 'Pastries & Treats',
    image: '/realimages/pasteries/pastery shop.webp',
    text: 'Freshly made chin-chin, doughnuts, cookies and fine pastries — perfect for events, corporate gifting, or simply treating yourself and loved ones.',
    cta: { label: 'Enquire Now', href: '/contact' },
  },
  {
    icon: 'sparkles' as const,
    title: 'Event Decor & Room Surprises',
    image: '/realimages/Birthday cakes/cake 1.webp',
    text: 'Make moments magical with romantic room surprises and elegant event styling. We help you create unforgettable experiences around your celebration.',
    cta: { label: 'Plan an Event', href: '/contact' },
  },
  {
    icon: 'graduation' as const,
    title: 'Cake Training & Masterclasses',
    image: '/realimages/Master class/master class students1.webp',
    text: 'Professional, hands-on courses for beginners to advanced bakers. Learn the craft, the artistry and the business of cakes — and earn your certificate.',
    cta: { label: 'View Courses', href: '/training' },
  },
]

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="What We Offer"
        title="Crafted for Every Celebration"
        description="From bespoke cakes to professional training, we bring artistry, flavor and unforgettable experiences to every occasion."
      />

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4">
          {DETAILED.map((service, i) => {
            const Icon = ICONS[service.icon]
            const reversed = i % 2 === 1
            return (
              <div
                key={service.title}
                className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${
                    reversed ? 'md:order-2' : ''
                  }`}
                >
                  <Image
                    src={service.image || '/placeholder.svg'}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className={`flex flex-col gap-4 ${reversed ? 'md:order-1' : ''}`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h2 className="font-serif text-3xl text-foreground text-balance">
                    {service.title}
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                  <div>
                    <Button asChild>
                      <Link href={service.cta.href}>{service.cta.label}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
