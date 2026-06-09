import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/site'

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
      <div className="mb-10 max-w-xl">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-primary">
          Loved by Our Clients
        </p>
        <h2 className="text-balance font-serif text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Trusted for life&apos;s biggest celebrations
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {TESTIMONIALS.map((t) => (
          <figure
            key={t.name}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
          >
            <Quote className="size-7 text-gold" />
            <blockquote className="flex-1 text-pretty leading-relaxed text-foreground">
              {t.quote}
            </blockquote>
            <figcaption>
              <p className="font-serif text-base font-semibold text-foreground">
                {t.name}
              </p>
              <p className="text-sm text-muted-foreground">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
