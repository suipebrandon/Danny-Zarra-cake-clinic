import Link from 'next/link'
import { Cake, Cookie, Sparkles, GraduationCap, ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/site'

const ICONS = {
  cake: Cake,
  cookie: Cookie,
  sparkles: Sparkles,
  graduation: GraduationCap,
}

export function ServicesPreview() {
  return (
    <section className="bg-secondary/30">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <div className="mb-10 max-w-xl">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-primary">
            What We Do
          </p>
          <h2 className="text-balance font-serif text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            From a single slice to a sculptural centerpiece
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon as keyof typeof ICONS]
            return (
              <div
                key={service.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
          >
            Explore all services
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
