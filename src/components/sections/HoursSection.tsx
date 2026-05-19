import type { HoursContent, SiteTheme } from '@/lib/types'

interface Props { content: HoursContent; theme: SiteTheme }

function fmt(t: string) {
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`
}

export function HoursSection({ content, theme }: Props) {
  return (
    <section id="hours" className="py-20 px-6 bg-white">
      <div className="max-w-lg mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-10" style={{ color: theme.primaryColor }}>
          Hours
        </h2>
        <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
          {content.rows.map((row, i) => (
            <div key={i} className={`flex justify-between items-center px-6 py-3 ${!row.isOpen ? 'bg-gray-50' : 'bg-white'}`}>
              <span className="font-medium text-gray-700 w-28 text-left">{row.day}</span>
              {row.isOpen ? (
                <span className="text-gray-600">{fmt(row.open)} – {fmt(row.close)}</span>
              ) : (
                <span className="text-gray-400 italic">Closed</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
