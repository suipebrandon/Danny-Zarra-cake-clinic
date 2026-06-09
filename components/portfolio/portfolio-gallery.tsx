'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search, ArrowUpRight } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { CAKES, type Cake, type CakeCategory } from '@/lib/site'
import { cn } from '@/lib/utils'

const FILTERS: ('All' | CakeCategory)[] = [
  'All',
  'Wedding',
  'Birthday',
  'Sculptural',
  'Pastries',
  'Corporate',
]

export function PortfolioGallery() {
  const [filter, setFilter] = useState<'All' | CakeCategory>('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Cake | null>(null)

  const filtered = useMemo(() => {
    return CAKES.filter((cake) => {
      const matchesFilter = filter === 'All' || cake.category === filter
      const matchesQuery =
        query.trim() === '' ||
        cake.title.toLowerCase().includes(query.toLowerCase()) ||
        cake.description.toLowerCase().includes(query.toLowerCase()) ||
        cake.category.toLowerCase().includes(query.toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [filter, query])

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 lg:py-16">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                filter === f
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:border-primary/50',
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by occasion or theme"
            className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">
          No cakes match your search. Try a different filter or keyword.
        </p>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {filtered.map((cake) => (
            <button
              key={cake.id}
              type="button"
              onClick={() => setSelected(cake)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-border text-left"
            >
              <Image
                src={cake.image || '/placeholder.svg'}
                alt={cake.title}
                width={600}
                height={750}
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent p-5 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-xs font-medium uppercase tracking-wider text-background/80">
                  {cake.category}
                </span>
                <span className="font-serif text-xl font-semibold text-background">
                  {cake.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          {selected && (
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-square md:aspect-auto">
                <Image
                  src={selected.image || '/placeholder.svg'}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  {selected.category}
                </span>
                <DialogTitle className="font-serif text-2xl font-semibold text-foreground">
                  {selected.title}
                </DialogTitle>
                {selected.priceFrom && (
                  <p className="text-sm font-medium text-primary">
                    From {selected.priceFrom}
                  </p>
                )}
                <DialogDescription className="leading-relaxed text-muted-foreground">
                  {selected.description}
                </DialogDescription>
                <Link
                  href={`/order?cake=${selected.id}`}
                  className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Order Similar
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
