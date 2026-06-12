import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Award, Heart, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About',
  description:
    "The story behind Danny's Zara Cake Clinic and its visionary founder — a celebrated cake artist, entrepreneur and titleholder.",
}

const VALUES = [
  {
    icon: Sparkles,
    title: 'Artistry First',
    text: 'Every cake is treated as a sculpture — an edible work of art crafted to astonish.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    text: 'We pour passion into every detail, because your celebration deserves nothing less.',
  },
  {
    icon: Award,
    title: 'Excellence',
    text: 'Premium ingredients, flawless finishes and a relentless pursuit of perfection.',
  },
]

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Our Story"
        title="Where Passion Meets Artistry"
        description="Danny's Zara Cake Clinic was born from a dream — to turn cakes into unforgettable experiences and empower others to do the same."
      />

      {/* Founder */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/realimages/Master class/designer cake master class.webp"
              alt="The founder of Danny's Zara Cake Clinic in her studio"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <p className="font-sans text-sm font-medium uppercase tracking-widest text-primary">
              Meet the Founder
            </p>
            <h2 className="font-serif text-3xl text-foreground md:text-4xl text-balance">
              A Visionary Artist & Entrepreneur
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              As CEO and lead artist, our founder has built Danny&apos;s Zara
              Cake Clinic into one of Limbe&apos;s most sought-after luxury cake
              studios. A celebrated titleholder and businesswoman, she blends
              artistry with ambition — creating breathtaking sculptural cakes
              that have become the talk of celebrations across Cameroon.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Beyond the studio, her mission is to empower the next generation
              of cake artists through hands-on training, turning passion into
              prosperity for women and creatives in her community.
            </p>
            <div className="mt-2 flex gap-3">
              <Button asChild>
                <Link href="/order">Order a Cake</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/training">Join the Academy</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">
              What We Stand For
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <v.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-serif text-xl text-card-foreground">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
