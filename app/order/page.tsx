import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { OrderForm } from '@/components/order/order-form'

export const metadata: Metadata = {
  title: 'Order a Cake',
  description:
    'Request your bespoke custom cake in a few simple steps. Tell us your vision and we will craft an edible masterpiece.',
}

export default function OrderPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Bespoke Orders"
        title="Commission Your Masterpiece"
        description="Tell us about your celebration and we'll craft a one-of-a-kind cake just for you. It only takes a minute."
      />
      <OrderForm />
    </main>
  )
}
