'use client'

import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { SectionBlock } from './SectionBlock'
import type { Section } from '@/lib/types'
import { Layers } from 'lucide-react'

interface Props {
  sections: Section[]
  selectedId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

export function Canvas({ sections, selectedId, onSelect, onDelete }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
        {sections.map(section => (
          <SectionBlock
            key={section.id}
            section={section}
            isSelected={selectedId === section.id}
            onSelect={() => onSelect(section.id)}
            onDelete={() => onDelete(section.id)}
          />
        ))}
      </SortableContext>

      {sections.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
          <Layers className="w-8 h-8 mb-3 opacity-40" />
          <p className="text-sm font-medium">No sections yet</p>
          <p className="text-xs mt-1">Add sections from the panel on the left</p>
        </div>
      )}
    </div>
  )
}
