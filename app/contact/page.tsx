import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ContactForm } from '@/components/contact/contact-form'
import { SITE } from '@/lib/site'
import { Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon } from '@/components/brand-icons'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    "Get in touch with Danny's Zara Cake Clinic in Limbe, Cameroon. Order a cake, join the academy, or plan your event.",
}

const DETAILS = [
  {
    icon: Phone,
    label: 'Call / WhatsApp',
    value: SITE.phone,
    href: `tel:${SITE.phoneRaw}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: SITE.address,
    href: undefined,
  },
]

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Get in Touch"
        title="Let's Create Something Sweet"
        description="Whether you're planning a celebration, commissioning a masterpiece, or ready to learn the craft — we'd love to hear from you."
      />

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              {DETAILS.map((d) => {
                const content = (
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                        {d.label}
                      </p>
                      <p className="mt-1 text-lg text-foreground">{d.value}</p>
                    </div>
                  </div>
                )
                return d.href ? (
                  <a
                    key={d.label}
                    href={d.href}
                    className="transition-opacity hover:opacity-70"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={d.label}>{content}</div>
                )
              })}
            </div>

            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                Follow Us
              </p>
              <div className="mt-3 flex gap-3">
                <a
                  href={SITE.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href={SITE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Danny's Zara Cake Clinic location in Limbe"
                src="https://www.google.com/maps?q=Limbe%2C%20Cameroon&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  )
}
