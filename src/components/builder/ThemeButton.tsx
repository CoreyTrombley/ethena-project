'use client'

import { useState } from 'react'
import { Palette } from 'lucide-react'
import { ThemeDialog } from './ThemeDialog'
import type { SiteTheme } from '@/lib/types'

interface Props {
  theme: SiteTheme
  onChange: (theme: SiteTheme) => void
}

export function ThemeButton({ theme, onChange }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-2 p-4 border-t border-gray-100">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Theme</p>
      <button
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition-colors"
      >
        <Palette className="w-4 h-4" />
        Customize Theme
      </button>
      <div className="flex items-center gap-2 px-2.5 py-1.5 bg-gray-50 rounded-lg border border-gray-100 text-xs text-gray-500 min-w-0">
        <div className="flex gap-1 shrink-0">
          {[theme.primaryColor, theme.secondaryColor, theme.accentColor].map((c, i) => (
            <div key={i} className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: c }} />
          ))}
        </div>
        <span className="truncate">{theme.font} · {theme.buttonShape}</span>
      </div>
      <ThemeDialog open={open} onOpenChange={setOpen} theme={theme} onChange={onChange} />
    </div>
  )
}
