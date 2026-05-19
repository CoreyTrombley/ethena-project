export type SectionType =
  | 'hero'
  | 'about'
  | 'menu'
  | 'hours'
  | 'reservations'
  | 'ordering'
  | 'contact'
  | 'gallery'

export interface HeroContent {
  title: string
  subtitle: string
  ctaText: string
  ctaLink: string
  backgroundImageUrl: string
}

export interface AboutContent {
  heading: string
  body: string
  imageUrl: string
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: string
  dietary: string[]
}

export interface MenuCategory {
  id: string
  name: string
  items: MenuItem[]
}

export interface MenuContent {
  categories: MenuCategory[]
}

export interface DayHours {
  day: string
  isOpen: boolean
  open: string
  close: string
}

export interface HoursContent {
  rows: DayHours[]
}

export interface ReservationsContent {
  heading: string
  description: string
  buttonText: string
  buttonLink: string
  phone: string
}

export interface OrderingLink {
  platform: string
  url: string
}

export interface OrderingContent {
  heading: string
  description: string
  links: OrderingLink[]
}

export interface ContactContent {
  address: string
  phone: string
  email: string
  mapEmbedUrl: string
}

export interface GalleryImage {
  id: string
  url: string
  caption: string
}

export interface GalleryContent {
  heading: string
  images: GalleryImage[]
}

export type SectionContent =
  | HeroContent
  | AboutContent
  | MenuContent
  | HoursContent
  | ReservationsContent
  | OrderingContent
  | ContactContent
  | GalleryContent

export interface Section {
  id: string
  type: SectionType
  content: SectionContent
}

export interface SiteTheme {
  primaryColor: string    // hex — CTA buttons
  secondaryColor: string  // hex — section backgrounds (gray variants)
  accentColor: string     // hex — decorative bars, icons, markers
  font: string            // Google Font name e.g. "Inter", "Playfair Display"
  buttonShape: 'sharp' | 'rounded'
  mood: 'light' | 'dark'
}

export interface SiteData {
  theme: SiteTheme
  sections: Section[]
}

export interface Site {
  id: string
  slug: string
  editKey: string
  name: string
  data: SiteData
  createdAt: string
  updatedAt: string
}
