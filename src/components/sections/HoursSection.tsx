import type { HoursContent, SiteTheme } from '@/lib/types'

interface Props { content: HoursContent; theme: SiteTheme }

function fmt(t: string) {
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${ampm}`
}

export function HoursSection({ content, theme }: Props) {
  const isDark = theme.mood === 'dark'
  return (
    <section
      id="hours"
      className="py-20 px-6"
      style={{ backgroundColor: isDark ? '#111827' : '#ffffff' }}
    >
      <div className="max-w-lg mx-auto text-center">
        <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ backgroundColor: theme.accentColor }} />
        <h2
          className="text-3xl sm:text-4xl font-bold mb-10"
          style={{ fontFamily: `'${theme.font}', sans-serif`, color: isDark ? '#f9fafb' : '#111827' }}
        >
          Hours
        </h2>
        <div
          className="divide-y rounded-2xl overflow-hidden shadow-sm border"
          style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}
        >
          {content.rows.map((row, i) => (
            <div
              key={i}
              className="flex justify-between items-center px-6 py-3.5"
              style={{ backgroundColor: row.isOpen ? (isDark ? '#111827' : '#ffffff') : (isDark ? '#1f2937' : '#f9fafb') }}
            >
              <span className="font-medium w-28 text-left" style={{ color: isDark ? '#e5e7eb' : '#1f2937' }}>{row.day}</span>
              {row.isOpen ? (
                <span style={{ color: isDark ? '#9ca3af' : '#4b5563' }}>{fmt(row.open)} – {fmt(row.close)}</span>
              ) : (
                <span className="italic text-sm" style={{ color: isDark ? '#6b7280' : '#9ca3af' }}>Closed</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
