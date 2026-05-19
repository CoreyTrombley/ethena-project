'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2, Image, AlignLeft, UtensilsCrossed, Clock, CalendarCheck, ShoppingBag, MapPin, LayoutGrid } from 'lucide-react'
import { SectionRenderer } from '@/components/sections/SectionRenderer'
import { cn } from '@/lib/utils'
import type { Section, SiteTheme, SectionType } from '@/lib/types'

const ICONS: Record<SectionType, React.ReactNode> = {
  hero: <Image className="w-3.5 h-3.5" />,
  about: <AlignLeft className="w-3.5 h-3.5" />,
  menu: <UtensilsCrossed className="w-3.5 h-3.5" />,
  hours: <Clock className="w-3.5 h-3.5" />,
  reservations: <CalendarCheck className="w-3.5 h-3.5" />,
  ordering: <ShoppingBag className="w-3.5 h-3.5" />,
  contact: <MapPin className="w-3.5 h-3.5" />,
  gallery: <LayoutGrid className="w-3.5 h-3.5" />,
}

const LABELS: Record<SectionType, string> = {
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
  section: Section
  theme: SiteTheme
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
}

export function SortableSectionWrapper({ section, theme, isSelected, onSelect, onDelete }: Props) {
  const {
    attributes, listeners, setNodeRef, transform, transition, isDragging,
  } = useSortable({ id: section.id })

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        boxShadow: isSelected ? 'inset 0 0 0 3px #D97706' : undefined,
        opacity: isDragging ? 0.4 : 1,
        position: 'relative',
        zIndex: isDragging ? 50 : undefined,
      }}
      className="group"
    >
      {/* Floating toolbar — always visible when selected, hover-reveal otherwise */}
      <div
        className={cn(
          'absolute top-2 left-1/2 -translate-x-1/2 z-30',
          'flex items-center gap-1 px-2 py-1 rounded-full',
          'bg-white border border-gray-200 shadow-md',
          'transition-opacity duration-150',
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
        )}
      >
        {/* Drag handle */}
        <button
          {...attributes}
          {...listeners}
          className="p-1 text-gray-400 hover:text-gray-700 cursor-grab active:cursor-grabbing touch-none"
          title="Drag to reorder"
          onClick={e => e.stopPropagation()}
        >
          <GripVertical className="w-4 h-4" />
        </button>

        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-600 px-1 select-none">
          <span className="text-amber-600">{ICONS[section.type]}</span>
          {LABELS[section.type]}
        </span>

        <button
          onClick={e => { e.stopPropagation(); onDelete() }}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          title="Remove section"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Section preview */}
      <div className="relative">
        <SectionRenderer section={section} theme={theme} />
        {/* Transparent overlay captures clicks for selection without triggering links */}
        <div
          className="absolute inset-0 z-20 cursor-pointer"
          onClick={onSelect}
        />
      </div>
    </div>
  )
}
