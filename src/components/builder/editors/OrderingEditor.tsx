'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Trash2 } from 'lucide-react'
import type { OrderingContent } from '@/lib/types'

interface Props {
  content: OrderingContent
  onChange: (c: OrderingContent) => void
}

const PLATFORMS = ['DoorDash', 'Uber Eats', 'Grubhub', 'Instacart', 'Own Website']

export function OrderingEditor({ content, onChange }: Props) {
  function addLink() {
    onChange({ ...content, links: [...content.links, { platform: 'DoorDash', url: '' }] })
  }

  function updateLink(i: number, key: 'platform' | 'url', val: string) {
    const links = content.links.map((l, idx) => idx === i ? { ...l, [key]: val } : l)
    onChange({ ...content, links })
  }

  function deleteLink(i: number) {
    onChange({ ...content, links: content.links.filter((_, idx) => idx !== i) })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label>Heading</Label>
        <Input value={content.heading} onChange={e => onChange({ ...content, heading: e.target.value })} />
      </div>
      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea value={content.description} onChange={e => onChange({ ...content, description: e.target.value })} rows={2} />
      </div>
      <div className="space-y-2">
        <Label>Ordering Links</Label>
        {content.links.map((link, i) => (
          <div key={i} className="flex gap-2 items-center">
            <select
              value={link.platform}
              onChange={e => updateLink(i, 'platform', e.target.value)}
              className="border border-gray-200 rounded-md text-sm px-2 py-1.5 h-9 bg-white"
            >
              {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <Input
              value={link.url}
              onChange={e => updateLink(i, 'url', e.target.value)}
              placeholder="https://…"
              className="flex-1 h-9 text-sm"
            />
            <Button size="icon" variant="ghost" className="w-8 h-8 hover:text-red-500" onClick={() => deleteLink(i)}>
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        ))}
        <Button size="sm" variant="outline" onClick={addLink} className="w-full">
          <Plus className="w-3.5 h-3.5 mr-1" /> Add Platform
        </Button>
      </div>
    </div>
  )
}
