import type { ReservationsContent, SiteTheme } from '@/lib/types'
import { Phone } from 'lucide-react'

interface Props { content: ReservationsContent; theme: SiteTheme }

export function ReservationsSection({ content, theme }: Props) {
  return (
    <section id="reservations" className="py-20 px-6 bg-gray-50">
      <div className="max-w-xl mx-auto text-center">
        <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ backgroundColor: theme.primaryColor }} />
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{content.heading}</h2>
        {content.description && (
          <p className="text-gray-600 text-lg mb-8">{content.description}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {content.buttonLink && (
            <a
              href={content.buttonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 rounded-full text-white font-semibold text-lg transition-opacity hover:opacity-85"
              style={{ backgroundColor: theme.primaryColor }}
            >
              {content.buttonText || 'Reserve a Table'}
            </a>
          )}
          {content.phone && (
            <a
              href={`tel:${content.phone}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 font-semibold text-lg text-gray-800 border-gray-300 hover:border-gray-400 transition-colors bg-white"
            >
              <Phone className="w-5 h-5" style={{ color: theme.primaryColor }} />
              {content.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
