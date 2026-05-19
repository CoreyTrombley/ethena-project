'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent
} from '@dnd-kit/core'
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { Canvas } from './Canvas'
import { SectionPalette } from './SectionPalette'
import { EditPanel } from './EditPanel'
import { ThemeEditor } from './ThemeEditor'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'
import { UtensilsCrossed, ExternalLink, Copy, CheckCircle2, Loader2 } from 'lucide-react'
import { defaultSection } from '@/lib/defaults'
import type { Site, Section, SectionType, SiteTheme } from '@/lib/types'

interface Props {
  site: Site
  editKey: string
}

export function BuilderShell({ site, editKey }: Props) {
  const [sections, setSections] = useState<Section[]>(site.data.sections)
  const [theme, setTheme] = useState<SiteTheme>(site.data.theme)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved')
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const selectedSection = sections.find(s => s.id === selectedId) ?? null

  const save = useCallback(async (s: Section[], t: SiteTheme) => {
    setSaveStatus('saving')
    await fetch(`/api/sites/${site.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ editKey, data: { sections: s, theme: t } }),
    })
    setSaveStatus('saved')
  }, [site.id, editKey])

  // debounced auto-save
  useEffect(() => {
    setSaveStatus('unsaved')
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => save(sections, theme), 800)
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current) }
  }, [sections, theme, save])

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setSections(prev => {
        const oldIndex = prev.findIndex(s => s.id === active.id)
        const newIndex = prev.findIndex(s => s.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  function addSection(type: SectionType) {
    const section = defaultSection(type, site.name)
    setSections(prev => [...prev, section])
    setSelectedId(section.id)
  }

  function deleteSection(id: string) {
    setSections(prev => prev.filter(s => s.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  function updateSectionContent(id: string, content: Section['content']) {
    setSections(prev => prev.map(s => s.id === id ? { ...s, content } : s))
  }

  function copyLink() {
    const url = `${window.location.origin}/r/${site.slug}`
    navigator.clipboard.writeText(url)
    toast.success('Link copied to clipboard!')
  }

  function openPreview() {
    window.open(`/r/${site.slug}`, '_blank')
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Toaster position="bottom-right" />

      {/* Top bar */}
      <header className="flex items-center gap-4 px-4 py-3 bg-white border-b shrink-0">
        <div className="flex items-center gap-2 font-semibold text-gray-800 mr-auto">
          <UtensilsCrossed className="w-5 h-5 text-amber-600" />
          <span className="hidden sm:inline text-sm text-gray-500">MenuCraft /</span>
          <span className="text-sm">{site.name}</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-400">
          {saveStatus === 'saving' && <><Loader2 className="w-3 h-3 animate-spin" /> Saving…</>}
          {saveStatus === 'saved' && <><CheckCircle2 className="w-3 h-3 text-green-500" /> Saved</>}
          {saveStatus === 'unsaved' && 'Unsaved changes'}
        </div>

        <Button size="sm" variant="outline" onClick={copyLink} className="gap-1.5">
          <Copy className="w-3.5 h-3.5" /> Copy Link
        </Button>
        <Button size="sm" onClick={openPreview} className="gap-1.5 bg-amber-600 hover:bg-amber-700 text-white">
          <ExternalLink className="w-3.5 h-3.5" /> Preview Site
        </Button>
      </header>

      {/* 3-column layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: palette */}
        <aside className="w-64 shrink-0 bg-white border-r flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4">
            <SectionPalette onAdd={addSection} />
          </div>
          <ThemeEditor theme={theme} onChange={setTheme} />
        </aside>

        {/* Center: canvas */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-medium text-gray-700">Your Sections</h2>
              <span className="text-xs text-gray-400">Drag to reorder</span>
            </div>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <Canvas
                sections={sections}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onDelete={deleteSection}
              />
            </DndContext>
          </div>
        </main>

        {/* Right: edit panel */}
        <aside className="w-80 shrink-0 bg-white border-l overflow-y-auto">
          <div className="p-4">
            <EditPanel
              section={selectedSection}
              onChangeContent={content => selectedId && updateSectionContent(selectedId, content)}
            />
          </div>
        </aside>
      </div>
    </div>
  )
}
