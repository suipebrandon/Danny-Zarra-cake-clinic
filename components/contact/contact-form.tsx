'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SITE, whatsappLink } from '@/lib/site'
import { MessageCircle } from 'lucide-react'

export function ContactForm() {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const valid = name && message

  const waMessage = [
    `Hello ${SITE.name}!`,
    '',
    `Name: ${name}`,
    subject ? `Subject: ${subject}` : '',
    '',
    message,
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
      <h2 className="font-serif text-2xl text-card-foreground">
        Send Us a Message
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Fill in the form and we&apos;ll continue the conversation on WhatsApp.
      </p>
      <div className="mt-6 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-name">Full Name</Label>
          <Input
            id="c-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-subject">Subject (optional)</Label>
          <Input
            id="c-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="What is this about?"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-message">Message</Label>
          <Textarea
            id="c-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we help you?"
          />
        </div>
        <Button asChild disabled={!valid} className="mt-2 w-full gap-2">
          <a
            href={valid ? whatsappLink(waMessage) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!valid}
          >
            <MessageCircle className="h-4 w-4" />
            Send via WhatsApp
          </a>
        </Button>
      </div>
    </div>
  )
}
