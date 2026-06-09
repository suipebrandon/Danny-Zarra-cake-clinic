import Link from 'next/link'
import { whatsappLink } from '@/lib/site'
import { MessageCircle, ArrowRight } from 'lucide-react'

export function HomeCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-secondary/40 px-6 py-12 text-center md:px-12 md:py-16">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-primary">
          Let&apos;s Create Something Unforgettable
        </p>
        <h2 className="mx-auto max-w-2xl text-balance font-serif text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Ready to commission your dream cake?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Tell us about your event and our team will design something truly
          special. Quick quotes available on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Start Your Order
            <ArrowRight className="size-4" />
          </Link>
          <a
            href={whatsappLink(
              "Hello! I'd like a quote for a custom cake.",
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-teal hover:text-teal-foreground hover:border-teal"
          >
            <MessageCircle className="size-4" />
            Quote on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
