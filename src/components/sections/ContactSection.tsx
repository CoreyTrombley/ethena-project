import type { ContactContent, SiteTheme } from '@/lib/types'
import { MapPin, Phone, Mail } from 'lucide-react'

interface Props { content: ContactContent; theme: SiteTheme }

export function ContactSection({ content, theme }: Props) {
  return (
    <section id="contact" className="py-20 px-6 bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ backgroundColor: theme.accentColor }} />
          <h2
            className="text-3xl sm:text-4xl font-bold text-white"
            style={{ fontFamily: `'${theme.font}', sans-serif` }}
          >
            Find Us
          </h2>
        </div>
        <div className={`grid gap-8 ${content.mapEmbedUrl ? 'md:grid-cols-2' : 'place-items-center'}`}>
          <div className="flex flex-col gap-6">
            {content.address && (
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0" style={{ color: theme.accentColor }} />
                <p className="text-gray-300">{content.address}</p>
              </div>
            )}
            {content.phone && (
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0" style={{ color: theme.accentColor }} />
                <a href={`tel:${content.phone}`} className="text-gray-300 hover:text-white transition-colors">{content.phone}</a>
              </div>
            )}
            {content.email && (
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" style={{ color: theme.accentColor }} />
                <a href={`mailto:${content.email}`} className="text-gray-300 hover:text-white transition-colors">{content.email}</a>
              </div>
            )}
          </div>
          {content.mapEmbedUrl && (
            <div className="rounded-xl overflow-hidden h-64 md:h-full min-h-[200px]">
              <iframe
                src={content.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant location"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
