import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader } from '@/components/page-header'
import { RegistrationForm } from '@/components/training/registration-form'
import { COURSES } from '@/lib/site'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Check, Clock, GraduationCap, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Cake Training Academy',
  description:
    'Turn your passion into a profitable craft. Hands-on professional cake decorating courses from beginner to advanced.',
}

const FAQS = [
  {
    q: 'Do I need any prior experience?',
    a: 'Not at all. Our Foundation Class is built for complete beginners. More advanced programs assume you have mastered the basics.',
  },
  {
    q: 'Are tools and ingredients provided?',
    a: 'Yes. All ingredients, tools and equipment are provided during class. You will also receive a starter guide to take home.',
  },
  {
    q: 'Do I receive a certificate?',
    a: 'Yes. Every graduate receives a Danny&apos;s Zara Cake Clinic certificate of completion to launch their journey.',
  },
  {
    q: 'Can I pay in installments?',
    a: 'We offer flexible payment plans for our longer programs. Message us on WhatsApp to arrange a plan that works for you.',
  },
]

export default function TrainingPage() {
  return (
    <main>
      <PageHeader
        eyebrow="The Academy"
        title="Master the Art of Cake"
        description="Transform your passion into a thriving business. Learn directly from an award-winning cake artist in hands-on, intimate classes."
      />

      {/* Intro */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/realimages/Master class/master class students1.webp"
              alt="Students learning cake decorating in a hands-on workshop"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="font-serif text-3xl text-foreground md:text-4xl text-balance">
              Learn from a Master, Build a Business
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Our academy goes beyond decorating. You&apos;ll learn the craft,
              the artistry, and the business skills needed to turn cakes into a
              profitable career. Every class is intimate, hands-on, and tailored
              to your goals.
            </p>
            <ul className="flex flex-col gap-3">
              {[
                'Hands-on, practical training',
                'Small class sizes for personal attention',
                'Business, pricing & branding guidance',
                'Certificate of completion',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="bg-muted py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-sans text-sm font-medium uppercase tracking-widest text-primary">
              Programs
            </p>
            <h2 className="mt-2 font-serif text-3xl text-foreground md:text-4xl">
              Choose Your Path
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className={cn(
                  'relative flex flex-col rounded-2xl border bg-card p-6 shadow-sm',
                  course.featured
                    ? 'border-primary ring-1 ring-primary'
                    : 'border-border',
                )}
              >
                {course.featured && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    <Star className="h-3 w-3" />
                    Most Popular
                  </span>
                )}
                <div className="flex items-center gap-2 text-primary">
                  <GraduationCap className="h-5 w-5" />
                  <span className="text-sm font-medium uppercase tracking-wide">
                    {course.level}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl text-card-foreground">
                  {course.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {course.summary}
                </p>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-2xl text-foreground">
                    {course.price}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {course.duration}
                </div>

                <ul className="mt-6 flex flex-col gap-2 border-t border-border pt-6">
                  {course.modules.map((m) => (
                    <li
                      key={m}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration + FAQ */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">
              Frequently Asked
            </h2>
            <Accordion type="single" collapsible className="mt-6">
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-medium">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div id="register">
            <RegistrationForm />
          </div>
        </div>
      </section>
    </main>
  )
}
