import { NextRequest, NextResponse } from 'next/server'
import { createSite, slugExists } from '@/lib/db'
import { defaultSections } from '@/lib/defaults'
import { generateId, generateEditKey, slugify } from '@/lib/utils'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { name } = body as { name: string }

  if (!name?.trim()) {
    return NextResponse.json({ error: 'Restaurant name is required' }, { status: 400 })
  }

  let slug = slugify(name)
  if (!slug) slug = 'restaurant'

  // ensure slug uniqueness
  let candidate = slug
  let suffix = 2
  while (slugExists(candidate)) {
    candidate = `${slug}-${suffix++}`
  }

  const id = generateId()
  const editKey = generateEditKey()

  const site = createSite({
    id,
    slug: candidate,
    editKey,
    name: name.trim(),
    data: {
      theme: { primaryColor: '#D97706', secondaryColor: '#F1F5F9', accentColor: '#D97706', font: 'Inter', buttonShape: 'rounded', mood: 'light' },
      sections: defaultSections(name.trim()),
    },
  })

  return NextResponse.json({ id: site.id, slug: site.slug, editKey: site.editKey })
}
