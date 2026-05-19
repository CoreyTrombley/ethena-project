import Database from 'better-sqlite3'
import fs from 'fs'
import path from 'path'
import type { Site, SiteData } from './types'
import { migrateTheme } from './defaults'

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'restaurants.db')

fs.mkdirSync(path.dirname(dbPath), { recursive: true })

const db = new Database(dbPath)

db.exec(`
  CREATE TABLE IF NOT EXISTS sites (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    edit_key TEXT NOT NULL,
    name TEXT NOT NULL,
    data TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )
`)

interface SiteRow {
  id: string
  slug: string
  edit_key: string
  name: string
  data: string
  created_at: string
  updated_at: string
}

function rowToSite(row: SiteRow): Site {
  const data = JSON.parse(row.data) as SiteData
  data.theme = migrateTheme(data.theme as unknown as Record<string, unknown>)
  return {
    id: row.id,
    slug: row.slug,
    editKey: row.edit_key,
    name: row.name,
    data,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export function createSite(site: Omit<Site, 'createdAt' | 'updatedAt'>): Site {
  const now = new Date().toISOString()
  db.prepare(`
    INSERT INTO sites (id, slug, edit_key, name, data, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(site.id, site.slug, site.editKey, site.name, JSON.stringify(site.data), now, now)
  return { ...site, createdAt: now, updatedAt: now }
}

export function getSiteById(id: string): Site | null {
  const row = db.prepare('SELECT * FROM sites WHERE id = ?').get(id) as SiteRow | undefined
  return row ? rowToSite(row) : null
}

export function getSiteBySlug(slug: string): Site | null {
  const row = db.prepare('SELECT * FROM sites WHERE slug = ?').get(slug) as SiteRow | undefined
  return row ? rowToSite(row) : null
}

export function slugExists(slug: string): boolean {
  const row = db.prepare('SELECT id FROM sites WHERE slug = ?').get(slug)
  return !!row
}

export function updateSite(id: string, data: SiteData): Site | null {
  const now = new Date().toISOString()
  db.prepare('UPDATE sites SET data = ?, updated_at = ? WHERE id = ?').run(JSON.stringify(data), now, id)
  return getSiteById(id)
}
