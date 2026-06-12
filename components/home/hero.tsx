import Link from 'next/link'
import Image from 'next/image'
import { MapPin, ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary/30">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:px-8 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-foreground">
            <span className="size-1.5 rounded-full bg-gold" />
            Grand Opening · Limbe · November 2025
          </span>
          <h1 className="text-balance font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Luxury Cake Artistry & Professional Training in Limbe
          </h1>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Danny&apos;s Zara Cake Clinic crafts sculptural masterpieces — from
            dress cakes to mansions — and trains the next generation of cake
            artists across Cameroon and beyond.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Order a Cake
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/training"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              Join Training
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              View Portfolio
            </Link>
          </div>
          <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" />
            Adamu Street, New Town, Limbe
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border shadow-2xl shadow-primary/10 sm:aspect-square lg:aspect-[4/5]">
            <Image
              src="/realimages/Hero/hero.webp"
              alt="A spectacular luxury multi-tier sculptural cake by Danny's Zara Cake Clinic"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-lg sm:block">
            <p className="font-serif text-2xl font-semibold text-foreground">
              2.8M+ CFA
            </p>
            <p className="text-xs text-muted-foreground">
              Signature commissions
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
