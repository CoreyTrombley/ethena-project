import type { Section, SiteTheme } from '@/lib/types'
import { HeroSection } from './HeroSection'
import { AboutSection } from './AboutSection'
import { MenuSection } from './MenuSection'
import { HoursSection } from './HoursSection'
import { ReservationsSection } from './ReservationsSection'
import { OrderingSection } from './OrderingSection'
import { ContactSection } from './ContactSection'
import { GallerySection } from './GallerySection'
import type {
  HeroContent, AboutContent, MenuContent, HoursContent,
  ReservationsContent, OrderingContent, ContactContent, GalleryContent,
} from '@/lib/types'

interface Props {
  section: Section
  theme: SiteTheme
}

export function SectionRenderer({ section, theme }: Props) {
  switch (section.type) {
    case 'hero': return <HeroSection content={section.content as HeroContent} theme={theme} />
    case 'about': return <AboutSection content={section.content as AboutContent} theme={theme} />
    case 'menu': return <MenuSection content={section.content as MenuContent} theme={theme} />
    case 'hours': return <HoursSection content={section.content as HoursContent} theme={theme} />
    case 'reservations': return <ReservationsSection content={section.content as ReservationsContent} theme={theme} />
    case 'ordering': return <OrderingSection content={section.content as OrderingContent} theme={theme} />
    case 'contact': return <ContactSection content={section.content as ContactContent} theme={theme} />
    case 'gallery': return <GallerySection content={section.content as GalleryContent} theme={theme} />
  }
}
