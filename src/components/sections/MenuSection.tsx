import type { MenuContent, SiteTheme } from '@/lib/types'

interface Props { content: MenuContent; theme: SiteTheme }

const DIETARY_LABELS: Record<string, string> = { V: 'Vegetarian', Ve: 'Vegan', GF: 'Gluten-Free' }

export function MenuSection({ content, theme }: Props) {
  const isDark = theme.mood === 'dark'
  const sectionBg = isDark ? '#1f2937' : theme.secondaryColor
  const headingColor = isDark ? '#f9fafb' : '#111827'
  const cardBg = isDark ? '#111827' : '#ffffff'
  const cardBorder = isDark ? '#374151' : '#f3f4f6'

  return (
    <section id="menu" className="py-20 px-6" style={{ backgroundColor: sectionBg }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ backgroundColor: theme.accentColor }} />
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: `'${theme.font}', sans-serif`, color: headingColor }}
          >
            Our Menu
          </h2>
        </div>
        {content.categories.map(cat => (
          <div key={cat.id} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 rounded-full shrink-0" style={{ backgroundColor: theme.accentColor }} />
              <h3 className="text-xl font-semibold" style={{ color: headingColor }}>{cat.name}</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {cat.items.map(item => (
                <div
                  key={item.id}
                  className="flex justify-between gap-4 rounded-xl p-4 shadow-sm border"
                  style={{ backgroundColor: cardBg, borderColor: cardBorder }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold" style={{ color: headingColor }}>{item.name}</span>
                      {item.dietary.map(tag => (
                        <span
                          key={tag}
                          title={DIETARY_LABELS[tag]}
                          className="text-xs px-1.5 py-0.5 rounded-full font-medium bg-green-50 text-green-700 border border-green-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {item.description && (
                      <p className="text-sm mt-1 leading-snug" style={{ color: isDark ? '#9ca3af' : '#6b7280' }}>{item.description}</p>
                    )}
                  </div>
                  {item.price && (
                    <span className="font-bold shrink-0" style={{ color: headingColor }}>${item.price}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
