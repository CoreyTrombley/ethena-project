'use client'

import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import type { SiteTheme } from '@/lib/types'

const COLORS = [
  { label: 'Amber', value: '#D97706' },
  { label: 'Rose', value: '#E11D48' },
  { label: 'Emerald', value: '#059669' },
  { label: 'Blue', value: '#2563EB' },
  { label: 'Violet', value: '#7C3AED' },
  { label: 'Slate', value: '#334155' },
]

interface Props {
  theme: SiteTheme
  onChange: (t: SiteTheme) => void
}

export function ThemeEditor({ theme, onChange }: Props) {
  return (
    <div className="flex flex-col gap-4 p-4 border-t border-gray-100">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Theme</p>
      <div className="space-y-2">
        <Label className="text-xs">Accent Color</Label>
        <div className="flex gap-2 flex-wrap">
          {COLORS.map(c => (
            <button
              key={c.value}
              title={c.label}
              onClick={() => onChange({ ...theme, primaryColor: c.value })}
              className={cn(
                'w-7 h-7 rounded-full border-2 transition-transform hover:scale-110',
                theme.primaryColor === c.value ? 'border-gray-800 scale-110' : 'border-transparent',
              )}
              style={{ backgroundColor: c.value }}
            />
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label className="text-xs">Font Style</Label>
        <div className="flex gap-2">
          {(['sans', 'serif'] as const).map(f => (
            <button
              key={f}
              onClick={() => onChange({ ...theme, font: f })}
              className={cn(
                'flex-1 py-1.5 text-sm rounded-md border transition-colors',
                theme.font === f ? 'border-gray-800 bg-gray-800 text-white' : 'border-gray-200 text-gray-600 hover:border-gray-400',
                f === 'serif' ? 'font-serif' : 'font-sans',
              )}
            >
              {f === 'sans' ? 'Modern' : 'Classic'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
