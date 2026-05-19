import { NextRequest, NextResponse } from 'next/server'
import { getSiteById, updateSite } from '@/lib/db'
import type { SiteData } from '@/lib/types'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const site = getSiteById(id)
  if (!site) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(site)
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()
  const { editKey, data } = body as { editKey: string; data: SiteData }

  const site = getSiteById(id)
  if (!site) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (site.editKey !== editKey) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })

  const updated = updateSite(id, data)
  return NextResponse.json(updated)
}
