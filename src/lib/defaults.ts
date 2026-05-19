import type {
  SectionType, SectionContent, Section, HoursContent, MenuContent, HeroContent,
  AboutContent, ReservationsContent, OrderingContent, ContactContent, GalleryContent,
  SiteTheme,
} from './types'
import { generateId } from './utils'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export function defaultContent(type: SectionType, restaurantName = ''): SectionContent {
  switch (type) {
    case 'hero':
      return {
        title: restaurantName || 'Welcome to Our Restaurant',
        subtitle: 'Experience unforgettable flavors in every bite',
        ctaText: 'View Menu',
        ctaLink: '#menu',
        backgroundImageUrl: '',
      } satisfies HeroContent
    case 'about':
      return {
        heading: 'Our Story',
        body: 'Tell your guests what makes your restaurant special. Share your passion for food, your culinary philosophy, and what inspires your menu.',
        imageUrl: '',
      } satisfies AboutContent
    case 'menu':
      return {
        categories: [
          {
            id: generateId(),
            name: 'Starters',
            items: [
              { id: generateId(), name: 'Sample Dish', description: 'A delicious starter', price: '9.99', dietary: [] },
            ],
          },
        ],
      } satisfies MenuContent
    case 'hours':
      return {
        rows: DAYS.map(day => ({
          day,
          isOpen: day !== 'Sunday',
          open: '11:00',
          close: '22:00',
        })),
      } satisfies HoursContent
    case 'reservations':
      return {
        heading: 'Make a Reservation',
        description: 'Book a table and we\'ll have everything ready for your arrival.',
        buttonText: 'Reserve a Table',
        buttonLink: '',
        phone: '',
      } satisfies ReservationsContent
    case 'ordering':
      return {
        heading: 'Order Online',
        description: 'Enjoy our food from the comfort of your home.',
        links: [{ platform: 'DoorDash', url: '' }],
      } satisfies OrderingContent
    case 'contact':
      return {
        address: '123 Main Street, Your City, ST 00000',
        phone: '(555) 000-0000',
        email: 'hello@yourrestaurant.com',
        mapEmbedUrl: '',
      } satisfies ContactContent
    case 'gallery':
      return {
        heading: 'Gallery',
        images: [],
      } satisfies GalleryContent
  }
}

export function defaultSection(type: SectionType, restaurantName = ''): Section {
  return {
    id: generateId(),
    type,
    content: defaultContent(type, restaurantName),
  }
}

export function defaultSections(restaurantName: string): Section[] {
  return (
    ['hero', 'menu', 'hours', 'contact'] as SectionType[]
  ).map(type => defaultSection(type, restaurantName))
}

export function migrateTheme(raw: Record<string, unknown>): SiteTheme {
  const primaryColor = (raw.primaryColor as string) || '#D97706'
  let font = (raw.font as string) || 'Inter'
  if (font === 'sans') font = 'Inter'
  if (font === 'serif') font = 'Playfair Display'
  return {
    primaryColor,
    secondaryColor: (raw.secondaryColor as string) || '#F1F5F9',
    accentColor: (raw.accentColor as string) || primaryColor,
    font,
    buttonShape: (raw.buttonShape as 'sharp' | 'rounded') || 'rounded',
    mood: (raw.mood as 'light' | 'dark') || 'light',
  }
}
