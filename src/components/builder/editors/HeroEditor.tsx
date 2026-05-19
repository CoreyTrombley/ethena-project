'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { HeroContent } from '@/lib/types'

interface Props {
  content: HeroContent
  onChange: (c: HeroContent) => void
}

export function HeroEditor({ content, onChange }: Props) {
  const set = (key: keyof HeroContent) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...content, [key]: e.target.value })

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label>Restaurant Name / Headline</Label>
        <Input value={content.title} onChange={set('title')} placeholder="e.g. The Golden Fork" />
      </div>
      <div className="space-y-1.5">
        <Label>Subtitle</Label>
        <Input value={content.subtitle} onChange={set('subtitle')} placeholder="A tagline or short description" />
      </div>
      <div className="space-y-1.5">
        <Label>Button Text</Label>
        <Input value={content.ctaText} onChange={set('ctaText')} placeholder="e.g. View Our Menu" />
      </div>
      <div className="space-y-1.5">
        <Label>Button Link</Label>
        <Input value={content.ctaLink} onChange={set('ctaLink')} placeholder="#menu or a URL" />
      </div>
      <div className="space-y-1.5">
        <Label>Background Image URL <span className="text-gray-400 font-normal">(optional)</span></Label>
        <Input value={content.backgroundImageUrl} onChange={set('backgroundImageUrl')} placeholder="https://…" />
        <p className="text-xs text-gray-400">Paste a direct image URL (Unsplash, etc.). Leave blank for a gradient.</p>
      </div>
    </div>
  )
}
