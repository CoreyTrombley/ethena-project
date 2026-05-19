'use client'

import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { SortableSectionWrapper } from './SortableSectionWrapper'
import type { Section, SiteTheme } from '@/lib/types'
import { Layers } from 'lucide-react'

interface Props {
  sections: Section[]
  theme: SiteTheme
  selectedId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

export function Canvas({ sections, theme, selectedId, onSelect, onDelete }: Props) {
  if (sections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center text-gray-400">
        <Layers className="w-10 h-10 mb-4 opacity-30" />
        <p className="font-medium text-gray-500">No sections yet</p>
        <p className="text-sm mt-1">Add sections from the panel on the left</p>
      </div>
    )
  }

  return (
    <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
      {sections.map(section => (
        <SortableSectionWrapper
          key={section.id}
          section={section}
          theme={theme}
          isSelected={selectedId === section.id}
          onSelect={() => onSelect(section.id)}
          onDelete={() => onDelete(section.id)}
        />
      ))}
    </SortableContext>
  )
}
