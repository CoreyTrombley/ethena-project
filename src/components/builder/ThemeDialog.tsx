'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { GOOGLE_FONTS } from '@/lib/googleFonts'
import { loadGoogleFont } from '@/lib/loadGoogleFont'
import type { SiteTheme } from '@/lib/types'

const COLOR_PRESETS = {
  primary:   ['#D97706', '#E11D48', '#059669', '#2563EB', '#7C3AED', '#334155'],
  secondary: ['#FEF3C7', '#FFE4E6', '#D1FAE5', '#DBEAFE', '#EDE9FE', '#F1F5F9'],
  accent:    ['#F59E0B', '#F43F5E', '#10B981', '#3B82F6', '#8B5CF6', '#64748B'],
}

function isValidHex(s: string) {
  return /^#[0-9A-Fa-f]{6}$/.test(s)
}

interface ColorRowProps {
  label: string
  description: string
  value: string
  presets: string[]
  onChange: (c: string) => void
}

function ColorRow({ label, description, value, presets, onChange }: ColorRowProps) {
  const [input, setInput] = useState(value)
  useEffect(() => { setInput(value) }, [value])

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <span className="text-sm font-semibold text-gray-700">{label}</span>
          <span className="text-xs text-gray-400 ml-2">{description}</span>
        </div>
        <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
          <div className="w-6 h-6 shrink-0" style={{ backgroundColor: value }} />
          <input
            className="border-none outline-none w-20 px-2 py-0.5 text-xs font-mono text-gray-700 bg-white"
            value={input}
            onChange={e => setInput(e.target.value)}
            onBlur={() => isValidHex(input) ? onChange(input) : setInput(value)}
          />
        </div>
      </div>
      <div className="flex gap-1.5">
        {presets.map(c => (
          <button
            key={c}
            title={c}
            onClick={() => onChange(c)}
            className={cn(
              'w-6 h-6 rounded-full border-2 transition-transform hover:scale-110',
              value === c ? 'border-gray-800 scale-110' : 'border-transparent',
            )}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  )
}

function FontOption({ fontName, selected, onSelect }: { fontName: string; selected: boolean; onSelect: () => void }) {
  useEffect(() => { loadGoogleFont(fontName) }, [fontName])
  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full text-left px-3 py-2 text-sm border-l-2 transition-colors hover:bg-gray-50',
        selected ? 'border-blue-500 bg-blue-50 text-blue-900' : 'border-transparent text-gray-700',
      )}
      style={{ fontFamily: `'${fontName}', sans-serif` }}
    >
      {fontName}
    </button>
  )
}

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  theme: SiteTheme
  onChange: (theme: SiteTheme) => void
}

export function ThemeDialog({ open, onOpenChange, theme, onChange }: Props) {
  const [fontSearch, setFontSearch] = useState('')

  const filtered = fontSearch.trim()
    ? GOOGLE_FONTS.filter(f => f.toLowerCase().includes(fontSearch.toLowerCase())).slice(0, 30)
    : GOOGLE_FONTS.slice(0, 30)

  useEffect(() => { if (theme.font) loadGoogleFont(theme.font) }, [theme.font])

  function set<K extends keyof SiteTheme>(key: K, val: SiteTheme[K]) {
    onChange({ ...theme, [key]: val })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Customize Theme</DialogTitle>
          <p className="text-xs text-gray-400 mt-0.5">Changes apply live to the canvas</p>
        </DialogHeader>

        <div className="flex flex-col gap-5 py-2">

          {/* Colors */}
          <section>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Colors</p>
            <div className="flex flex-col gap-4">
              <ColorRow
                label="Primary" description="Buttons & CTAs"
                value={theme.primaryColor} presets={COLOR_PRESETS.primary}
                onChange={v => set('primaryColor', v)}
              />
              <ColorRow
                label="Secondary" description="Section backgrounds"
                value={theme.secondaryColor} presets={COLOR_PRESETS.secondary}
                onChange={v => set('secondaryColor', v)}
              />
              <ColorRow
                label="Accent" description="Icons & decorative elements"
                value={theme.accentColor} presets={COLOR_PRESETS.accent}
                onChange={v => set('accentColor', v)}
              />
            </div>
          </section>

          <div className="border-t border-gray-100" />

          {/* Font */}
          <section>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Font</p>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100">
                <span className="text-gray-400 text-sm">🔍</span>
                <input
                  className="flex-1 text-sm outline-none text-gray-700 placeholder:text-gray-400 bg-transparent"
                  placeholder="Search fonts…"
                  value={fontSearch}
                  onChange={e => setFontSearch(e.target.value)}
                />
              </div>
              <div className="max-h-36 overflow-y-auto divide-y divide-gray-50">
                {filtered.map(f => (
                  <FontOption
                    key={f}
                    fontName={f}
                    selected={theme.font === f}
                    onSelect={() => { set('font', f); setFontSearch('') }}
                  />
                ))}
              </div>
            </div>
            <div className="mt-2 px-3 py-2.5 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Preview</p>
              <p
                className="text-lg font-bold text-gray-800 leading-tight"
                style={{ fontFamily: `'${theme.font}', sans-serif` }}
              >
                The Quick Brown Fox
              </p>
              <p
                className="text-xs text-gray-500 mt-0.5"
                style={{ fontFamily: `'${theme.font}', sans-serif` }}
              >
                ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
              </p>
            </div>
          </section>

          <div className="border-t border-gray-100" />

          {/* Buttons + Mood */}
          <div className="grid grid-cols-2 gap-4">
            <section>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Buttons</p>
              <div className="flex gap-2">
                {(['sharp', 'rounded'] as const).map(shape => (
                  <button
                    key={shape}
                    onClick={() => set('buttonShape', shape)}
                    className={cn(
                      'flex-1 py-2 text-xs font-medium border transition-colors',
                      shape === 'rounded' ? 'rounded-full' : 'rounded',
                      theme.buttonShape === shape
                        ? 'border-gray-800 bg-gray-800 text-white'
                        : 'border-gray-200 text-gray-600 hover:border-gray-400',
                    )}
                  >
                    {shape === 'sharp' ? '■ Sharp' : '● Rounded'}
                  </button>
                ))}
              </div>
            </section>
            <section>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Mood</p>
              <div className="flex gap-2">
                {(['light', 'dark'] as const).map(mood => (
                  <button
                    key={mood}
                    onClick={() => set('mood', mood)}
                    className={cn(
                      'flex-1 py-2 text-xs font-medium border rounded-md transition-colors',
                      theme.mood === mood
                        ? 'border-gray-800 bg-gray-800 text-white'
                        : 'border-gray-200 text-gray-600 hover:border-gray-400',
                    )}
                  >
                    {mood === 'light' ? '☀ Light' : '☾ Dark'}
                  </button>
                ))}
              </div>
            </section>
          </div>

        </div>

        <div className="flex justify-end pt-2 border-t border-gray-100">
          <button
            onClick={() => onOpenChange(false)}
            className="px-5 py-2 text-sm font-semibold bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Done
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
