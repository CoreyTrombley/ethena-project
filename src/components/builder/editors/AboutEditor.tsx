'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { AboutContent } from '@/lib/types'

interface Props {
  content: AboutContent
  onChange: (c: AboutContent) => void
}

export function AboutEditor({ content, onChange }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label>Heading</Label>
        <Input
          value={content.heading}
          onChange={e => onChange({ ...content, heading: e.target.value })}
          placeholder="e.g. Our Story"
        />
      </div>
      <div className="space-y-1.5">
        <Label>Body Text</Label>
        <Textarea
          value={content.body}
          onChange={e => onChange({ ...content, body: e.target.value })}
          placeholder="Tell guests what makes your restaurant special…"
          rows={6}
        />
      </div>
      <div className="space-y-1.5">
        <Label>Photo URL <span className="text-gray-400 font-normal">(optional)</span></Label>
        <Input
          value={content.imageUrl}
          onChange={e => onChange({ ...content, imageUrl: e.target.value })}
          placeholder="https://…"
        />
      </div>
    </div>
  )
}
