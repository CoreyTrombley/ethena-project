import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getSiteBySlug } from '@/lib/db'
import { SectionRenderer } from '@/components/sections/SectionRenderer'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const site = getSiteBySlug(slug)
  if (!site) return {}
  return {
    title: site.name,
    description: `Welcome to ${site.name}. View our menu, hours, and more.`,
  }
}

export default async function RestaurantSitePage({ params }: Props) {
  const { slug } = await params
  const site = getSiteBySlug(slug)
  if (!site) notFound()

  const { theme, sections } = site.data

  return (
    <div className={theme.font === 'serif' ? 'font-serif' : 'font-sans'}>
      {sections.map(section => (
        <SectionRenderer key={section.id} section={section} theme={theme} />
      ))}

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-500 text-center py-6 text-sm">
        <div className="flex items-center justify-center gap-2 mb-1">
          <span>{site.name}</span>
        </div>
        <p className="text-xs text-gray-600">
          Built with{' '}
          <a href="/" className="text-gray-500 hover:text-gray-300 transition-colors underline underline-offset-2">
            MenuCraft
          </a>
        </p>
      </footer>
    </div>
  )
}
