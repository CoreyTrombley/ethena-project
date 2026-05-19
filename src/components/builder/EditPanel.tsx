'use client'

import type { Section, SectionType } from '@/lib/types'
import type {
  HeroContent, AboutContent, MenuContent, HoursContent,
  ReservationsContent, OrderingContent, ContactContent, GalleryContent
} from '@/lib/types'
import { HeroEditor } from './editors/HeroEditor'
import { AboutEditor } from './editors/AboutEditor'
import { MenuEditor } from './editors/MenuEditor'
import { HoursEditor } from './editors/HoursEditor'
import { ReservationsEditor } from './editors/ReservationsEditor'
import { OrderingEditor } from './editors/OrderingEditor'
import { ContactEditor } from './editors/ContactEditor'
import { GalleryEditor } from './editors/GalleryEditor'
import { MousePointerClick } from 'lucide-react'

const TITLES: Record<SectionType, string> = {
  hero: 'Hero Banner',
  about: 'About',
  menu: 'Menu',
  hours: 'Hours',
  reservations: 'Reservations',
  ordering: 'Order Online',
  contact: 'Contact',
  gallery: 'Gallery',
}

interface Props {
  section: Section | null
  onChangeContent: (content: Section['content']) => void
}

export function EditPanel({ section, onChangeContent }: Props) {
  if (!section) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 py-16">
        <MousePointerClick className="w-8 h-8 mb-3 opacity-40" />
        <p className="text-sm font-medium">Select a section to edit</p>
        <p className="text-xs mt-1">Click the pencil icon on any section</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold text-gray-800">{TITLES[section.type]}</h3>
        <p className="text-xs text-gray-400 mt-0.5">Edit the content for this section</p>
      </div>

      {section.type === 'hero' && (
        <HeroEditor content={section.content as HeroContent} onChange={onChangeContent} />
      )}
      {section.type === 'about' && (
        <AboutEditor content={section.content as AboutContent} onChange={onChangeContent} />
      )}
      {section.type === 'menu' && (
        <MenuEditor content={section.content as MenuContent} onChange={onChangeContent} />
      )}
      {section.type === 'hours' && (
        <HoursEditor content={section.content as HoursContent} onChange={onChangeContent} />
      )}
      {section.type === 'reservations' && (
        <ReservationsEditor content={section.content as ReservationsContent} onChange={onChangeContent} />
      )}
      {section.type === 'ordering' && (
        <OrderingEditor content={section.content as OrderingContent} onChange={onChangeContent} />
      )}
      {section.type === 'contact' && (
        <ContactEditor content={section.content as ContactContent} onChange={onChangeContent} />
      )}
      {section.type === 'gallery' && (
        <GalleryEditor content={section.content as GalleryContent} onChange={onChangeContent} />
      )}
    </div>
  )
}
