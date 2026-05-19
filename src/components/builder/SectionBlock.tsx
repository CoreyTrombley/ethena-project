'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Pencil, Trash2, Image, AlignLeft, UtensilsCrossed, Clock, CalendarCheck, ShoppingBag, MapPin, LayoutGrid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Section, SectionType } from '@/lib/types'

const ICONS: Record<SectionType, React.ReactNode> = {
  hero: <Image className="w-4 h-4" />,
  about: <AlignLeft className="w-4 h-4" />,
  menu: <UtensilsCrossed className="w-4 h-4" />,
  hours: <Clock className="w-4 h-4" />,
  reservations: <CalendarCheck className="w-4 h-4" />,
  ordering: <ShoppingBag className="w-4 h-4" />,
  contact: <MapPin className="w-4 h-4" />,
  gallery: <LayoutGrid className="w-4 h-4" />,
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
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
}

export function SectionBlock({ section, isSelected, onSelect, onDelete }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex items-center gap-3 p-3 rounded-lg border bg-white transition-all cursor-default',
        isDragging ? 'opacity-50 shadow-xl' : 'shadow-sm',
        isSelected ? 'border-amber-500 ring-2 ring-amber-200' : 'border-gray-200 hover:border-gray-300',
      )}
    >
      <button
        {...attributes}
        {...listeners}
        className="text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing touch-none p-1"
        title="Drag to reorder"
      >
        <GripVertical className="w-4 h-4" />
      </button>

      <div className="w-7 h-7 rounded bg-amber-50 flex items-center justify-center text-amber-700 shrink-0">
        {ICONS[section.type]}
      </div>

      <span className="flex-1 text-sm font-medium text-gray-700">{LABELS[section.type]}</span>

      <div className="flex items-center gap-1">
        <Button
          size="icon"
          variant="ghost"
          className="w-7 h-7 hover:bg-amber-50 hover:text-amber-700"
          onClick={onSelect}
          title="Edit section"
        >
          <Pencil className="w-3.5 h-3.5" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="w-7 h-7 hover:bg-red-50 hover:text-red-500"
          onClick={onDelete}
          title="Remove section"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  )
}
