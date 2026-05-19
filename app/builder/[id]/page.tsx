import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getSiteById } from '@/lib/db'
import { BuilderClientWrapper } from '@/components/builder/BuilderClientWrapper'

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ key?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const site = getSiteById(id)
  return { title: site ? `${site.name} — MenuCraft Builder` : 'MenuCraft Builder' }
}

export default async function BuilderPage({ params, searchParams }: Props) {
  const { id } = await params
  const { key } = await searchParams

  const site = getSiteById(id)
  if (!site) notFound()
  if (!key || key !== site.editKey) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center p-8">
        <div>
          <h1 className="text-xl font-semibold text-gray-800 mb-2">Access Denied</h1>
          <p className="text-gray-500">Invalid or missing edit key. Please use the link provided when you created your site.</p>
        </div>
      </div>
    )
  }

  return <BuilderClientWrapper site={site} editKey={key} />
}
