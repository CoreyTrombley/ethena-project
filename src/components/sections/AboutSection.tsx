import type { AboutContent, SiteTheme } from '@/lib/types'

interface Props { content: AboutContent; theme: SiteTheme }

export function AboutSection({ content, theme }: Props) {
  const isDark = theme.mood === 'dark'
  return (
    <section
      id="about"
      className="py-20 px-6"
      style={{ backgroundColor: isDark ? '#111827' : '#ffffff', color: isDark ? '#f9fafb' : undefined }}
    >
      <div className="max-w-5xl mx-auto">
        <div className={`grid gap-12 items-center ${content.imageUrl ? 'md:grid-cols-2' : ''}`}>
          <div>
            <div className="w-10 h-1 rounded-full mb-5" style={{ backgroundColor: theme.accentColor }} />
            <h2
              className="text-3xl sm:text-4xl font-bold mb-6"
              style={{ fontFamily: `'${theme.font}', sans-serif`, color: isDark ? '#f9fafb' : '#111827' }}
            >
              {content.heading}
            </h2>
            <p className="text-lg leading-relaxed whitespace-pre-wrap" style={{ color: isDark ? '#9ca3af' : '#4b5563' }}>
              {content.body}
            </p>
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
