import type { GalleryContent, SiteTheme } from '@/lib/types'

interface Props { content: GalleryContent; theme: SiteTheme }

export function GallerySection({ content, theme }: Props) {
  const images = content.images.filter(img => img.url)
  if (images.length === 0) return null

  const isDark = theme.mood === 'dark'
  return (
    <section
      id="gallery"
      className="py-20 px-6"
      style={{ backgroundColor: isDark ? '#1f2937' : theme.secondaryColor }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ backgroundColor: theme.accentColor }} />
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: `'${theme.font}', sans-serif`, color: isDark ? '#f9fafb' : '#111827' }}
          >
            {content.heading || 'Gallery'}
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {images.map(img => (
            <div
              key={img.id}
              className="aspect-square rounded-xl overflow-hidden shadow-sm"
              style={{ backgroundColor: isDark ? '#374151' : '#e5e7eb' }}
            >
              <img
                src={img.url}
                alt={img.caption || ''}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
