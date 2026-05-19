import type { MenuContent, SiteTheme } from '@/lib/types'

interface Props { content: MenuContent; theme: SiteTheme }

const DIETARY_LABELS: Record<string, string> = { V: 'Vegetarian', Ve: 'Vegan', GF: 'Gluten-Free' }

export function MenuSection({ content, theme }: Props) {
  return (
    <section id="menu" className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ backgroundColor: theme.primaryColor }} />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Menu</h2>
        </div>

        {content.categories.map(cat => (
          <div key={cat.id} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 rounded-full shrink-0" style={{ backgroundColor: theme.primaryColor }} />
              <h3 className="text-xl font-semibold text-gray-800">{cat.name}</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {cat.items.map(item => (
                <div key={item.id} className="flex justify-between gap-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-gray-900">{item.name}</span>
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
                      <p className="text-gray-500 text-sm mt-1 leading-snug">{item.description}</p>
                    )}
                  </div>
                  {item.price && (
                    <span className="font-bold text-gray-900 shrink-0">${item.price}</span>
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
