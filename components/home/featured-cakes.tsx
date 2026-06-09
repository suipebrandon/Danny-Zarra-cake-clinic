import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CAKES } from '@/lib/site'
import { CakeCard } from '@/components/cake-card'

export function FeaturedCakes() {
  const featured = CAKES.slice(0, 4)
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-primary">
            The Collection
          </p>
          <h2 className="text-balance font-serif text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Award-winning cakes, sculpted by hand
          </h2>
        </div>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
        >
          View full portfolio
          <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {featured.map((cake) => (
          <CakeCard key={cake.id} cake={cake} />
        ))}
      </div>
    </section>
  )
}
