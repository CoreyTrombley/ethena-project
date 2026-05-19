'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { ReservationsContent } from '@/lib/types'

interface Props {
  content: ReservationsContent
  onChange: (c: ReservationsContent) => void
}

export function ReservationsEditor({ content, onChange }: Props) {
  const set = (key: keyof ReservationsContent) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...content, [key]: e.target.value })

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label>Heading</Label>
        <Input value={content.heading} onChange={set('heading')} placeholder="Make a Reservation" />
      </div>
      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea value={content.description} onChange={set('description')} rows={3} placeholder="Book a table…" />
      </div>
      <div className="space-y-1.5">
        <Label>Button Text</Label>
        <Input value={content.buttonText} onChange={set('buttonText')} placeholder="Reserve a Table" />
      </div>
      <div className="space-y-1.5">
        <Label>Booking Link <span className="text-gray-400 font-normal">(OpenTable, Resy, etc.)</span></Label>
        <Input value={content.buttonLink} onChange={set('buttonLink')} placeholder="https://…" />
      </div>
      <div className="space-y-1.5">
        <Label>Phone Number <span className="text-gray-400 font-normal">(optional)</span></Label>
        <Input value={content.phone} onChange={set('phone')} placeholder="(555) 000-0000" />
      </div>
    </div>
  )
}
