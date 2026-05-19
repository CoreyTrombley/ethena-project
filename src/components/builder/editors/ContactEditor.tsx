'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { ContactContent } from '@/lib/types'

interface Props {
  content: ContactContent
  onChange: (c: ContactContent) => void
}

export function ContactEditor({ content, onChange }: Props) {
  const set = (key: keyof ContactContent) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...content, [key]: e.target.value })

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label>Address</Label>
        <Input value={content.address} onChange={set('address')} placeholder="123 Main St, City, ST 00000" />
      </div>
      <div className="space-y-1.5">
        <Label>Phone</Label>
        <Input value={content.phone} onChange={set('phone')} placeholder="(555) 000-0000" />
      </div>
      <div className="space-y-1.5">
        <Label>Email</Label>
        <Input value={content.email} onChange={set('email')} placeholder="hello@yourrestaurant.com" type="email" />
      </div>
      <div className="space-y-1.5">
        <Label>Google Maps Embed URL <span className="text-gray-400 font-normal">(optional)</span></Label>
        <Input value={content.mapEmbedUrl} onChange={set('mapEmbedUrl')} placeholder="https://maps.google.com/…" />
        <p className="text-xs text-gray-400">Google Maps → Share → Embed a map → copy the src URL</p>
      </div>
    </div>
  )
}
