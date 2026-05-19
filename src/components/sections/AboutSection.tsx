import type { AboutContent, SiteTheme } from '@/lib/types'

interface Props { content: AboutContent; theme: SiteTheme }

export function AboutSection({ content, theme }: Props) {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className={`grid gap-12 items-center ${content.imageUrl ? 'md:grid-cols-2' : ''}`}>
          <div>
            <h2
              className={`text-3xl sm:text-4xl font-bold mb-6 ${theme.font === 'serif' ? 'font-serif' : ''}`}
              style={{ color: theme.primaryColor }}
            >
              {content.heading}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-wrap">{content.body}</p>
          </div>
          {content.imageUrl && (
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
              <img src={content.imageUrl} alt={content.heading} className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
