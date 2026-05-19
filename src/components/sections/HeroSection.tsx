import type { HeroContent, SiteTheme } from '@/lib/types'

interface Props { content: HeroContent; theme: SiteTheme }

export function HeroSection({ content, theme }: Props) {
  const hasBg = !!content.backgroundImageUrl

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[70vh] text-center px-6"
      style={!hasBg ? { backgroundColor: '#fafaf9' } : undefined}
    >
      {hasBg && (
        <>
          <img
            src={content.backgroundImageUrl}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </>
      )}
      <div className={`relative z-10 max-w-3xl mx-auto ${hasBg ? 'text-white' : 'text-gray-900'}`}>
        <h1
          className={`text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight ${
            theme.font === 'serif' ? 'font-serif' : 'font-sans'
          }`}
        >
          {content.title || 'Your Restaurant'}
        </h1>
        {content.subtitle && (
          <p className={`text-xl sm:text-2xl mb-8 ${hasBg ? 'text-white/85' : 'text-gray-500'}`}>
            {content.subtitle}
          </p>
        )}
        {content.ctaText && (
          <a
            href={content.ctaLink || '#menu'}
            className="inline-block px-8 py-4 rounded-full text-white font-semibold text-lg transition-opacity hover:opacity-85"
            style={{ backgroundColor: theme.primaryColor }}
          >
            {content.ctaText}
          </a>
        )}
      </div>
    </section>
  )
}
