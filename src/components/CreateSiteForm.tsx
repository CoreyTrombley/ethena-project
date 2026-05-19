'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ArrowRight, Loader2 } from 'lucide-react'

export function CreateSiteForm() {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    const res = await fetch('/api/sites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })
    const { id, editKey } = await res.json()
    router.push(`/builder/${id}?key=${editKey}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <Input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Your restaurant name…"
        className="flex-1 h-12 text-base"
        disabled={loading}
        required
      />
      <Button type="submit" disabled={loading || !name.trim()} className="h-12 px-6 text-base">
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
          <>Start Building <ArrowRight className="w-4 h-4 ml-2" /></>
        )}
      </Button>
    </form>
  )
}
