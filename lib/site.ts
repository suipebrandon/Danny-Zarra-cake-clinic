export const SITE = {
  name: "Danny's Zara Cake Clinic",
  shortName: 'DZCC',
  tagline: 'Luxury Cake Artistry & Professional Training in Limbe',
  phone: '+237 6 81 99 87 26',
  phoneRaw: '237681998726',
  email: 'endohrose@gmail.com',
  address: 'Adamu Street, New Town, Limbe, Cameroon',
  socials: {
    facebook: 'https://www.facebook.com/dannyzaracakesclinic/',
    instagram: 'https://instagram.com/danny_zara_2',
    tiktok: 'https://tiktok.com/@dannyzara2',
  },
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(message)}`
}

export type CakeCategory =
  | 'Wedding'
  | 'Birthday'
  | 'Sculptural'
  | 'Pastries'
  | 'Corporate'

export type Cake = {
  id: string
  title: string
  category: CakeCategory
  image: string
  description: string
  priceFrom?: string
}

export const CAKES: Cake[] = [
  {
    id: 'royal-dress',
    title: 'The Royal Gown',
    category: 'Sculptural',
    image: '/realimages/Creative Cakes/creativecake1.webp',
    description:
      'A life-inspired sculptural dress cake with cascading hand-piped ruffles and 24k edible gold detailing. A showstopper for grand celebrations.',
    priceFrom: '2,800,000 CFA',
  },
  {
    id: 'ivory-wedding',
    title: 'Ivory & Gold Wedding',
    category: 'Wedding',
    image: '/realimages/Creative Cakes/caketradtion1.webp',
    description:
      'A romantic four-tier masterpiece dressed in sugar flowers and delicate gold leaf — crafted for unforgettable weddings.',
    priceFrom: '650,000 CFA',
  },
  {
    id: 'celebration-birthday',
    title: 'Celebration Couture',
    category: 'Birthday',
    image: '/realimages/Birthday cakes/cake 2.webp',
    description:
      'A vibrant, joyful birthday cake finished with edible pearls, gold accents and bespoke decorations.',
    priceFrom: '120,000 CFA',
  },
  {
    id: 'mansion',
    title: 'The Mansion',
    category: 'Sculptural',
    image: '/realimages/Creative Cakes/caketower.webp',
    description:
      'An architectural marvel — a fully sculpted luxury mansion in cake, hand-detailed down to the windows and doors.',
    priceFrom: '3,500,000 CFA',
  },
  {
    id: 'bottle',
    title: 'Signature Bottle',
    category: 'Sculptural',
    image: '/realimages/Branded/cakebrand2.webp',
    description:
      'A hyper-realistic champagne bottle cake that fools every guest — the ultimate luxury surprise piece.',
    priceFrom: '450,000 CFA',
  },
  {
    id: 'pastries',
    title: 'Pastry Selection',
    category: 'Pastries',
    image: '/realimages/pasteries/pastery2.webp',
    description:
      'An elegant assortment of chin-chin, glazed doughnuts and decorated cookies, perfect for events and gifting.',
    priceFrom: '15,000 CFA',
  },
  {
    id: 'corporate',
    title: 'Corporate Signature',
    category: 'Corporate',
    image: '/realimages/Branded/cakebrand5.webp',
    description:
      'A sleek, brand-aligned celebration cake designed for corporate launches, anniversaries and milestones.',
    priceFrom: '300,000 CFA',
  },
  {
    id: 'character',
    title: 'Character Creation',
    category: 'Sculptural',
    image: '/realimages/Creative Cakes/creativecake.webp',
    description:
      'A whimsical hand-sculpted character cake that brings imagination to life for the little (and big) ones.',
    priceFrom: '180,000 CFA',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Gelam Dickson',
    role: 'Event Host, Limbe',
    quote:
      'Danny created the centerpiece of our entire event. Guests could not believe it was a cake. Absolutely world-class artistry.',
  },
  {
    name: 'Marie-Claire N.',
    role: 'Bride, Buea',
    quote:
      'Our wedding cake was beyond a dream. Every detail was perfect and the flavor matched the beauty. Thank you, DZCC.',
  },
  {
    name: 'Emmanuel T.',
    role: 'Brand Manager, Douala',
    quote:
      'We commissioned a corporate cake for our launch and it stole the show. Professional, punctual and stunning.',
  },
]

export const COURSES = [
  {
    id: 'beginner',
    name: 'Foundation Class',
    level: 'Beginner',
    duration: '2 Weeks',
    price: '75,000 CFA',
    featured: false,
    summary:
      'Master the essentials — baking perfect sponges, buttercream, basic icing and finishing techniques.',
    modules: [
      'Baking science & perfect sponges',
      'Buttercream & ganache basics',
      'Crumb-coating & smooth finishes',
      'Simple piping & borders',
      'Hygiene & kitchen setup',
    ],
  },
  {
    id: 'professional',
    name: 'Professional Masterclass',
    level: 'Intermediate',
    duration: '4 Weeks',
    price: '180,000 CFA',
    featured: true,
    summary:
      'Our signature program — fondant work, tiered cakes, structure and the artistry behind showstopping designs.',
    modules: [
      'Everything in Foundation',
      'Fondant covering & detailing',
      'Tiered & structured cakes',
      'Sugar flowers & figurines',
      'Pricing & client management',
      'Photography for social media',
    ],
  },
  {
    id: 'sculptural',
    name: 'Sculptural Mastery',
    level: 'Advanced',
    duration: '6 Weeks',
    price: '350,000 CFA',
    featured: false,
    summary:
      'Learn to build gravity-defying sculptural cakes — dress cakes, mansion cakes and hyper-realistic creations.',
    modules: [
      'Internal structures & support',
      'Carving & 3D sculpting',
      'Hyper-realistic painting',
      'Edible gold & luxury finishes',
      'Building a premium brand',
      'Business & studio setup',
    ],
  },
]

export const SERVICES = [
  {
    title: 'Custom Cakes & Sculptures',
    description:
      'Bespoke sculptural masterpieces — dress cakes, mansion cakes, bottle cakes, character cakes and more.',
    icon: 'cake',
  },
  {
    title: 'Pastries & Treats',
    description:
      'Chin-chin, doughnuts, cookies and fine pastries crafted fresh for events, gifting and everyday indulgence.',
    icon: 'cookie',
  },
  {
    title: 'Event Decor & Room Surprises',
    description:
      'Romantic room surprises and elegant event styling to make your celebration truly unforgettable.',
    icon: 'sparkles',
  },
  {
    title: 'Cake Training & Masterclasses',
    description:
      'Professional, hands-on training that turns passion into a profitable craft — for beginners to intermediates.',
    icon: 'graduation',
  },
]
