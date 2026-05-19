import type { HeroContent, SiteTheme } from '@/lib/types'

interface Props { content: HeroContent; theme: SiteTheme }

export function HeroSection({ content, theme }: Props) {
  const hasBg = !!content.backgroundImageUrl
  const isDark = theme.mood === 'dark'
  const btnRadius = theme.buttonShape === 'sharp' ? '4px' : '9999px'

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[70vh] text-center px-6"
      style={!hasBg ? { backgroundColor: isDark ? '#111827' : '#fafaf9' } : undefined}
    >
      {hasBg && (
        <>
          <img src={content.backgroundImageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </>
      )}
      <div className={`relative z-10 max-w-3xl mx-auto ${hasBg ? 'text-white' : isDark ? 'text-gray-100' : 'text-gray-900'}`}>
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight"
          style={{ fontFamily: `'${theme.font}', sans-serif` }}
        >
          {content.title || 'Your Restaurant'}
        </h1>
        {content.subtitle && (
          <p className={`text-xl sm:text-2xl mb-8 ${hasBg ? 'text-white/85' : isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {content.subtitle}
          </p>
        )}
        {content.ctaText && (
          <a
            href={content.ctaLink || '#menu'}
            className="inline-block px-8 py-4 text-white font-semibold text-lg transition-opacity hover:opacity-85"
            style={{ backgroundColor: theme.primaryColor, borderRadius: btnRadius }}
          >
            {content.ctaText}
          </a>
        )}
      </div>
    </section>
  )
}
