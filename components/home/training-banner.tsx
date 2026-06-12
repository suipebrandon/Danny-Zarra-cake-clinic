import Link from 'next/link'
import Image from 'next/image'
import { Check, ArrowRight } from 'lucide-react'

const HIGHLIGHTS = [
  '2-week intensive beginners course',
  'Hands-on practical with all materials included',
  'Fondant, piping & sculpting masterclasses',
  'Accommodation option available',
]

export function TrainingBanner() {
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="/realimages/Master class/master class students1.webp"
            alt="Students learning cake decorating at Danny's Zara Cake Clinic training academy"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
            Training Academy
          </p>
          <h2 className="text-balance font-serif text-3xl font-semibold tracking-tight md:text-4xl">
            Turn your passion into a profitable craft
          </h2>
          <p className="max-w-lg leading-relaxed text-background/70">
            Learn directly from Danny Zara in a focused, hands-on program
            designed to take you from beginner to confident cake artist —
            complete with certification.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                <span className="text-background/85">{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/training"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground transition-opacity hover:opacity-90"
            >
              View Program & Register
              <ArrowRight className="size-4" />
            </Link>
            <span className="text-sm text-background/70">
              From 120,000 CFA
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
