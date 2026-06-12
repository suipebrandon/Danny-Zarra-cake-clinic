'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { COURSES, SITE, whatsappLink } from '@/lib/site'
import { MessageCircle } from 'lucide-react'

export function RegistrationForm({ defaultCourse }: { defaultCourse?: string }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [course, setCourse] = useState(defaultCourse ?? '')
  const [experience, setExperience] = useState('')

  const valid = name && phone && course

  const message = [
    `Hello ${SITE.name}! I'd like to register for cake training.`,
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Course: ${course}`,
    experience ? `Experience Level: ${experience}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
      <h3 className="font-serif text-2xl text-card-foreground">
        Reserve Your Seat
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Classes are intimate and fill quickly. Register and we&apos;ll confirm
        your spot on WhatsApp.
      </p>

      <div className="mt-6 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="reg-name">Full Name</Label>
          <Input
            id="reg-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="reg-phone">Phone / WhatsApp</Label>
          <Input
            id="reg-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+237 ..."
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="reg-course">Course</Label>
          <Select value={course} onValueChange={(value) => setCourse(value ?? '')}>
            <SelectTrigger id="reg-course">
              <SelectValue placeholder="Select a program" />
            </SelectTrigger>
            <SelectContent>
              {COURSES.map((c) => (
                <SelectItem key={c.id} value={c.name}>
                  {c.name} — {c.price}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="reg-exp">Experience Level (optional)</Label>
          <Select
            value={experience}
            onValueChange={(value) => setExperience(value ?? '')}
          >
            <SelectTrigger id="reg-exp">
              <SelectValue placeholder="How much have you baked?" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Complete beginner">
                Complete beginner
              </SelectItem>
              <SelectItem value="Some home baking">Some home baking</SelectItem>
              <SelectItem value="Selling already">
                Already selling cakes
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button asChild disabled={!valid} className="mt-2 w-full gap-2">
          <a
            href={valid ? whatsappLink(message) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!valid}
          >
            <MessageCircle className="h-4 w-4" />
            Register via WhatsApp
          </a>
        </Button>
      </div>
    </div>
  )
}
