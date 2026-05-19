'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Trash2 } from 'lucide-react'
import type { GalleryContent } from '@/lib/types'
import { generateId } from '@/lib/utils'

interface Props {
  content: GalleryContent
  onChange: (c: GalleryContent) => void
}

export function GalleryEditor({ content, onChange }: Props) {
  function addImage() {
    onChange({ ...content, images: [...content.images, { id: generateId(), url: '', caption: '' }] })
  }

  function updateImage(id: string, key: 'url' | 'caption', val: string) {
    onChange({
      ...content,
      images: content.images.map(img => img.id === id ? { ...img, [key]: val } : img),
    })
  }

  function deleteImage(id: string) {
    onChange({ ...content, images: content.images.filter(img => img.id !== id) })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label>Section Heading</Label>
        <Input
          value={content.heading}
          onChange={e => onChange({ ...content, heading: e.target.value })}
          placeholder="Gallery"
        />
      </div>

      <div className="space-y-2">
        <Label>Photos</Label>
        {content.images.map(img => (
          <div key={img.id} className="flex flex-col gap-1.5 border border-gray-100 rounded-lg p-2">
            {img.url && (
              <img src={img.url} alt={img.caption} className="w-full h-24 object-cover rounded" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
            )}
            <Input value={img.url} onChange={e => updateImage(img.id, 'url', e.target.value)} placeholder="Image URL https://…" className="text-sm h-8" />
            <div className="flex gap-2">
              <Input value={img.caption} onChange={e => updateImage(img.id, 'caption', e.target.value)} placeholder="Caption (optional)" className="text-sm h-8 flex-1" />
              <Button size="icon" variant="ghost" className="w-8 h-8 hover:text-red-500 shrink-0" onClick={() => deleteImage(img.id)}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        ))}
        <Button size="sm" variant="outline" onClick={addImage} className="w-full">
          <Plus className="w-3.5 h-3.5 mr-1" /> Add Photo
        </Button>
      </div>
    </div>
  )
}
