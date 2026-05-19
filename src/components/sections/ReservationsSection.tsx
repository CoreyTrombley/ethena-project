import type { ReservationsContent, SiteTheme } from '@/lib/types'
import { Phone } from 'lucide-react'

interface Props { content: ReservationsContent; theme: SiteTheme }

export function ReservationsSection({ content, theme }: Props) {
  const isDark = theme.mood === 'dark'
  const btnRadius = theme.buttonShape === 'sharp' ? '4px' : '9999px'
  return (
    <section
      id="reservations"
      className="py-20 px-6"
      style={{ backgroundColor: isDark ? '#1f2937' : theme.secondaryColor }}
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ backgroundColor: theme.accentColor }} />
        <h2
          className="text-3xl sm:text-4xl font-bold mb-4"
          style={{ fontFamily: `'${theme.font}', sans-serif`, color: isDark ? '#f9fafb' : '#111827' }}
        >
          {content.heading}
        </h2>
        {content.description && (
          <p className="text-lg mb-8" style={{ color: isDark ? '#9ca3af' : '#4b5563' }}>{content.description}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {content.buttonLink && (
            <a
              href={content.buttonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 text-white font-semibold text-lg transition-opacity hover:opacity-85"
              style={{ backgroundColor: theme.primaryColor, borderRadius: btnRadius }}
            >
              {content.buttonText || 'Reserve a Table'}
            </a>
          )}
          {content.phone && (
            <a
              href={`tel:${content.phone}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 font-semibold text-lg transition-colors hover:opacity-85"
              style={{
                borderRadius: btnRadius,
                borderColor: isDark ? '#374151' : '#d1d5db',
                backgroundColor: isDark ? '#111827' : '#ffffff',
                color: isDark ? '#f9fafb' : '#1f2937',
              }}
            >
              <Phone className="w-5 h-5" style={{ color: theme.accentColor }} />
              {content.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
