import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function WhatsAppWidget() {
  return (
    <a
      href={whatsappLink(
        "Hello Danny's Zara Cake Clinic! I'd like to make an enquiry.",
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-teal px-4 py-3 text-teal-foreground shadow-lg shadow-black/15 transition-transform hover:scale-105"
    >
      <MessageCircle className="size-5" />
      <span className="hidden text-sm font-medium sm:inline">Chat with us</span>
    </a>
  )
}
