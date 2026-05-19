import type { ReservationsContent, SiteTheme } from '@/lib/types'
import { Phone } from 'lucide-react'

interface Props { content: ReservationsContent; theme: SiteTheme }

export function ReservationsSection({ content, theme }: Props) {
  return (
    <section id="reservations" className="py-20 px-6" style={{ backgroundColor: `${theme.primaryColor}10` }}>
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: theme.primaryColor }}>
          {content.heading}
        </h2>
        {content.description && (
          <p className="text-gray-600 text-lg mb-8">{content.description}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {content.buttonLink && (
            <a
              href={content.buttonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 rounded-full text-white font-semibold text-lg transition-opacity hover:opacity-90"
              style={{ backgroundColor: theme.primaryColor }}
            >
              {content.buttonText || 'Reserve a Table'}
            </a>
          )}
          {content.phone && (
            <a
              href={`tel:${content.phone}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 font-semibold text-lg transition-colors hover:bg-white"
              style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
            >
              <Phone className="w-5 h-5" /> {content.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
