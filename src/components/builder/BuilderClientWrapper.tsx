'use client'

import dynamic from 'next/dynamic'
import type { Site } from '@/lib/types'

// ssr: false must live in a Client Component in Next.js 16.
// This prevents @dnd-kit's aria attributes from causing hydration mismatches.
const BuilderShell = dynamic(
  () => import('./BuilderShell').then(m => m.BuilderShell),
  { ssr: false },
)

interface Props {
  site: Site
  editKey: string
}

export function BuilderClientWrapper({ site, editKey }: Props) {
  return <BuilderShell site={site} editKey={editKey} />
}
