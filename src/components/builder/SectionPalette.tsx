'use client'

import { Plus, Image, AlignLeft, UtensilsCrossed, Clock, CalendarCheck, ShoppingBag, MapPin, LayoutGrid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { SectionType } from '@/lib/types'

const PALETTE_ITEMS: { type: SectionType; icon: React.ReactNode; label: string; desc: string }[] = [
  { type: 'hero', icon: <Image className="w-4 h-4" />, label: 'Hero', desc: 'Banner with your name & call-to-action' },
  { type: 'about', icon: <AlignLeft className="w-4 h-4" />, label: 'About', desc: 'Your story and restaurant overview' },
  { type: 'menu', icon: <UtensilsCrossed className="w-4 h-4" />, label: 'Menu', desc: 'Full menu with categories & prices' },
  { type: 'hours', icon: <Clock className="w-4 h-4" />, label: 'Hours', desc: 'Opening hours for each day' },
  { type: 'reservations', icon: <CalendarCheck className="w-4 h-4" />, label: 'Reservations', desc: 'Booking link or phone number' },
  { type: 'ordering', icon: <ShoppingBag className="w-4 h-4" />, label: 'Order Online', desc: 'Links to DoorDash, Uber Eats, etc.' },
  { type: 'contact', icon: <MapPin className="w-4 h-4" />, label: 'Contact', desc: 'Address, phone, email & map' },
  { type: 'gallery', icon: <LayoutGrid className="w-4 h-4" />, label: 'Gallery', desc: 'Photo grid to showcase your food' },
]

interface Props {
  onAdd: (type: SectionType) => void
}

export function SectionPalette({ onAdd }: Props) {
  return (
    <div className="flex flex-col gap-1 overflow-y-auto">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider px-1 mb-2">Sections</p>
      {PALETTE_ITEMS.map(({ type, icon, label, desc }) => (
        <div
          key={type}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 group transition-colors"
        >
          <div className="w-8 h-8 rounded-md bg-amber-50 flex items-center justify-center text-amber-700 shrink-0">
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800">{label}</p>
            <p className="text-xs text-gray-400 truncate">{desc}</p>
          </div>
          <Button
            size="icon"
            variant="ghost"
            className="shrink-0 w-7 h-7 opacity-0 group-hover:opacity-100 hover:bg-amber-100 hover:text-amber-700"
            onClick={() => onAdd(type)}
            title={`Add ${label} section`}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      ))}
    </div>
  )
}
