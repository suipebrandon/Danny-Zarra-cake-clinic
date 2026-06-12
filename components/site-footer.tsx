import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'
import { InstagramIcon, FacebookIcon } from '@/components/brand-icons'
import { SITE } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold text-foreground">
              Danny&apos;s Zara
            </span>
            <span className="text-[0.6rem] font-medium uppercase tracking-[0.35em] text-primary">
              Cake Clinic
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Luxury cake artistry and professional training in Limbe, Cameroon.
            Crafting sculptural masterpieces for unforgettable moments.
          </p>
          <div className="flex gap-3">
            <a
              href={SITE.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href={SITE.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex size-9 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <FacebookIcon className="size-4" />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-base font-semibold text-foreground">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link href="/portfolio" className="hover:text-primary">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-primary">
                Services
              </Link>
            </li>
            <li>
              <Link href="/training" className="hover:text-primary">
                Training Academy
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-primary">
                About Danny Zara
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-base font-semibold text-foreground">
            Order
          </h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link href="/order" className="hover:text-primary">
                Order a Cake
              </Link>
            </li>
            <li>
              <Link href="/training" className="hover:text-primary">
                Join Training
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary">
                Get a Quote
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-base font-semibold text-foreground">
            Visit & Contact
          </h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-primary" />
              <a href={`tel:${SITE.phoneRaw}`} className="hover:text-primary">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-primary" />
              <a href={`mailto:${SITE.email}`} className="hover:text-primary">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted-foreground md:flex-row md:px-8">
          <p>
            &copy; {new Date().getFullYear()} Danny&apos;s Zara Cake Clinic. All
            rights reserved.
          </p>
          <div className="flex flex-col items-center gap-2 md:flex-row">
            <p>Limbe &middot; Buea &middot; Yaoundé &middot; Worldwide delivery</p>
            <span className="hidden md:inline" aria-hidden="true">
              &middot;
            </span>
            <p>Developed by BDTech</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
