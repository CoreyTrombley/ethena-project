import type { OrderingContent, SiteTheme } from '@/lib/types'
import { ExternalLink } from 'lucide-react'

interface Props { content: OrderingContent; theme: SiteTheme }

export function OrderingSection({ content, theme }: Props) {
  return (
    <section id="ordering" className="py-20 px-6 bg-white">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: theme.primaryColor }}>
          {content.heading}
        </h2>
        {content.description && (
          <p className="text-gray-600 text-lg mb-8">{content.description}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
          {content.links.filter(l => l.url).map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 font-semibold transition-colors hover:text-white"
              style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = theme.primaryColor)}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {link.platform} <ExternalLink className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
