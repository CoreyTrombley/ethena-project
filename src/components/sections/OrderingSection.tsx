import type { OrderingContent, SiteTheme } from '@/lib/types'
import { ExternalLink } from 'lucide-react'

interface Props { content: OrderingContent; theme: SiteTheme }

export function OrderingSection({ content, theme }: Props) {
  const isDark = theme.mood === 'dark'
  const btnRadius = theme.buttonShape === 'sharp' ? '4px' : '9999px'
  return (
    <section
      id="ordering"
      className="py-20 px-6"
      style={{ backgroundColor: isDark ? '#111827' : '#ffffff' }}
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
        <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
          {content.links.filter(l => l.url).map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold transition-opacity hover:opacity-85"
              style={{ backgroundColor: theme.primaryColor, borderRadius: btnRadius }}
            >
              {link.platform} <ExternalLink className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
