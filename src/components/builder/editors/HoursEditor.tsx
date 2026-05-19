'use client'

import { Fragment } from 'react'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import type { HoursContent, DayHours } from '@/lib/types'

interface Props {
  content: HoursContent
  onChange: (c: HoursContent) => void
}

export function HoursEditor({ content, onChange }: Props) {
  function updateRow(index: number, patch: Partial<DayHours>) {
    const rows = content.rows.map((r, i) => (i === index ? { ...r, ...patch } : r))
    onChange({ rows })
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="grid grid-cols-[80px_40px_1fr] gap-x-3 gap-y-3 items-center">
        {content.rows.map((row, i) => (
          <Fragment key={i}>
            <Label className="text-sm font-medium">{row.day.slice(0, 3)}</Label>
            <Switch
              checked={row.isOpen}
              onCheckedChange={v => updateRow(i, { isOpen: v })}
            />
            {row.isOpen ? (
              <div className="flex items-center gap-1.5">
                <Input
                  type="time"
                  value={row.open}
                  onChange={e => updateRow(i, { open: e.target.value })}
                  className="h-8 text-xs w-full"
                />
                <span className="text-gray-400 text-xs shrink-0">to</span>
                <Input
                  type="time"
                  value={row.close}
                  onChange={e => updateRow(i, { close: e.target.value })}
                  className="h-8 text-xs w-full"
                />
              </div>
            ) : (
              <span className="text-xs text-gray-400">Closed</span>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
