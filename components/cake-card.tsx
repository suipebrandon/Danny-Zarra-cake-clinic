import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Cake } from '@/lib/site'

export function CakeCard({ cake }: { cake: Cake }) {
  return (
    <Link
      href={`/order?cake=${cake.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-xl hover:shadow-primary/10"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={cake.image || '/placeholder.svg'}
          alt={cake.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          {cake.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg font-semibold leading-tight text-foreground">
            {cake.title}
          </h3>
          <ArrowUpRight className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        {cake.priceFrom && (
          <p className="text-sm font-medium text-primary">
            From {cake.priceFrom}
          </p>
        )}
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {cake.description}
        </p>
      </div>
    </Link>
  )
}
