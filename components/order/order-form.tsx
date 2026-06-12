'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { SITE, whatsappLink } from '@/lib/site'
import { Check, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = ['Occasion', 'Design', 'Details', 'Contact'] as const

const OCCASIONS = [
  'Wedding',
  'Birthday',
  'Anniversary',
  'Corporate Event',
  'Baby Shower',
  'Graduation',
  'Other',
]

const CAKE_TYPES = [
  'Custom Sculptural Cake',
  'Tiered Wedding Cake',
  'Birthday Cake',
  'Character Cake',
  'Corporate Cake',
  'Pastries & Treats',
]

const FLAVORS = [
  'Vanilla',
  'Chocolate',
  'Red Velvet',
  'Marble',
  'Fruit',
  'Lemon',
  'Not sure yet',
]

const SERVINGS = ['Up to 20', '20 - 50', '50 - 100', '100 - 250', '250+']

const BUDGETS = [
  'Under 150,000 CFA',
  '150,000 - 500,000 CFA',
  '500,000 - 1,500,000 CFA',
  '1,500,000+ CFA',
]

type FormData = {
  occasion: string
  date: string
  cakeType: string
  flavor: string
  servings: string
  budget: string
  description: string
  name: string
  phone: string
  location: string
}

const INITIAL: FormData = {
  occasion: '',
  date: '',
  cakeType: '',
  flavor: '',
  servings: '',
  budget: '',
  description: '',
  name: '',
  phone: '',
  location: '',
}

export function OrderForm() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<FormData>(INITIAL)

  const update = (key: keyof FormData, value: string | null) =>
    setData((d) => ({ ...d, [key]: value ?? '' }))

  const canProceed = () => {
    if (step === 0) return data.occasion && data.date
    if (step === 1) return data.cakeType && data.flavor
    if (step === 2) return data.servings
    if (step === 3) return data.name && data.phone
    return true
  }

  const buildMessage = () => {
    return [
      `Hello ${SITE.name}! I'd like to request a custom cake.`,
      '',
      `Occasion: ${data.occasion}`,
      `Event Date: ${data.date}`,
      `Cake Type: ${data.cakeType}`,
      `Flavor: ${data.flavor}`,
      `Servings: ${data.servings}`,
      data.budget ? `Budget: ${data.budget}` : '',
      data.description ? `Design Notes: ${data.description}` : '',
      '',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.location ? `Location: ${data.location}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        {/* Stepper */}
        <ol className="mb-12 flex items-center justify-between">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full border text-sm font-medium transition-colors',
                    i < step
                      ? 'border-primary bg-primary text-primary-foreground'
                      : i === step
                        ? 'border-primary bg-background text-primary'
                        : 'border-border bg-background text-muted-foreground',
                  )}
                >
                  {i < step ? <Check className="h-5 w-5" /> : i + 1}
                </div>
                <span
                  className={cn(
                    'text-xs font-medium',
                    i <= step ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    'mx-2 h-px flex-1 transition-colors',
                    i < step ? 'bg-primary' : 'bg-border',
                  )}
                />
              )}
            </li>
          ))}
        </ol>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-10">
          {step === 0 && (
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl text-card-foreground">
                What are we celebrating?
              </h2>
              <div className="flex flex-col gap-2">
                <Label htmlFor="occasion">Occasion</Label>
                <Select
                  value={data.occasion}
                  onValueChange={(v) => update('occasion', v)}
                >
                  <SelectTrigger id="occasion">
                    <SelectValue placeholder="Select an occasion" />
                  </SelectTrigger>
                  <SelectContent>
                    {OCCASIONS.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="date">Event Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={data.date}
                  onChange={(e) => update('date', e.target.value)}
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl text-card-foreground">
                Design your cake
              </h2>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cakeType">Cake Type</Label>
                <Select
                  value={data.cakeType}
                  onValueChange={(v) => update('cakeType', v)}
                >
                  <SelectTrigger id="cakeType">
                    <SelectValue placeholder="Choose a style" />
                  </SelectTrigger>
                  <SelectContent>
                    {CAKE_TYPES.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="flavor">Preferred Flavor</Label>
                <Select
                  value={data.flavor}
                  onValueChange={(v) => update('flavor', v)}
                >
                  <SelectTrigger id="flavor">
                    <SelectValue placeholder="Choose a flavor" />
                  </SelectTrigger>
                  <SelectContent>
                    {FLAVORS.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Design Notes (optional)</Label>
                <Textarea
                  id="description"
                  rows={4}
                  placeholder="Describe your vision — colors, theme, inspiration, special requests..."
                  value={data.description}
                  onChange={(e) => update('description', e.target.value)}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl text-card-foreground">
                Size & budget
              </h2>
              <div className="flex flex-col gap-2">
                <Label htmlFor="servings">Number of Servings</Label>
                <Select
                  value={data.servings}
                  onValueChange={(v) => update('servings', v)}
                >
                  <SelectTrigger id="servings">
                    <SelectValue placeholder="Estimated guests" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVINGS.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="budget">Budget Range (optional)</Label>
                <Select
                  value={data.budget}
                  onValueChange={(v) => update('budget', v)}
                >
                  <SelectTrigger id="budget">
                    <SelectValue placeholder="Select a range" />
                  </SelectTrigger>
                  <SelectContent>
                    {BUDGETS.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl text-card-foreground">
                Your contact details
              </h2>
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={data.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Your name"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="phone">Phone / WhatsApp</Label>
                <Input
                  id="phone"
                  value={data.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="+237 ..."
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="location">Delivery Location (optional)</Label>
                <Input
                  id="location"
                  value={data.location}
                  onChange={(e) => update('location', e.target.value)}
                  placeholder="City / neighborhood"
                />
              </div>

              <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
                We&apos;ll receive your request on WhatsApp and respond with a
                tailored quote and consultation.
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>

            {step < STEPS.length - 1 ? (
              <Button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                disabled={!canProceed()}
                className="gap-1"
              >
                Continue
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button asChild disabled={!canProceed()} className="gap-2">
                <a
                  href={canProceed() ? whatsappLink(buildMessage()) : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!canProceed()}
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Request via WhatsApp
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
