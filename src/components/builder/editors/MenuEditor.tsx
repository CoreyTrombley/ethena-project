'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Plus, Trash2, ChevronDown, ChevronRight } from 'lucide-react'
import type { MenuContent, MenuCategory, MenuItem } from '@/lib/types'
import { generateId } from '@/lib/utils'
import { useState } from 'react'

interface Props {
  content: MenuContent
  onChange: (c: MenuContent) => void
}

const DIETARY_OPTIONS = ['V', 'Ve', 'GF']
const DIETARY_LABELS: Record<string, string> = { V: 'Vegetarian', Ve: 'Vegan', GF: 'Gluten-Free' }

export function MenuEditor({ content, onChange }: Props) {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({})

  function toggleCategory(id: string) {
    setOpenCategories(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function addCategory() {
    const newCat: MenuCategory = { id: generateId(), name: 'New Category', items: [] }
    onChange({ categories: [...content.categories, newCat] })
    setOpenCategories(prev => ({ ...prev, [newCat.id]: true }))
  }

  function updateCategory(id: string, patch: Partial<MenuCategory>) {
    onChange({
      categories: content.categories.map(c => c.id === id ? { ...c, ...patch } : c),
    })
  }

  function deleteCategory(id: string) {
    onChange({ categories: content.categories.filter(c => c.id !== id) })
  }

  function addItem(catId: string) {
    const newItem: MenuItem = { id: generateId(), name: '', description: '', price: '', dietary: [] }
    updateCategory(catId, { items: [...(content.categories.find(c => c.id === catId)?.items ?? []), newItem] })
  }

  function updateItem(catId: string, itemId: string, patch: Partial<MenuItem>) {
    const cat = content.categories.find(c => c.id === catId)
    if (!cat) return
    updateCategory(catId, {
      items: cat.items.map(i => i.id === itemId ? { ...i, ...patch } : i),
    })
  }

  function deleteItem(catId: string, itemId: string) {
    const cat = content.categories.find(c => c.id === catId)
    if (!cat) return
    updateCategory(catId, { items: cat.items.filter(i => i.id !== itemId) })
  }

  function toggleDietary(catId: string, itemId: string, tag: string, currentDietary: string[]) {
    const next = currentDietary.includes(tag)
      ? currentDietary.filter(d => d !== tag)
      : [...currentDietary, tag]
    updateItem(catId, itemId, { dietary: next })
  }

  return (
    <div className="flex flex-col gap-3">
      {content.categories.map(cat => (
        <div key={cat.id} className="border border-gray-200 rounded-lg overflow-hidden">
          {/* Category header */}
          <div className="flex items-center gap-2 p-3 bg-gray-50">
            <button onClick={() => toggleCategory(cat.id)} className="text-gray-400 hover:text-gray-600">
              {openCategories[cat.id] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            <Input
              value={cat.name}
              onChange={e => updateCategory(cat.id, { name: e.target.value })}
              className="flex-1 h-8 text-sm font-medium border-0 bg-transparent p-0 focus-visible:ring-0"
              placeholder="Category name"
            />
            <span className="text-xs text-gray-400">{cat.items.length} item{cat.items.length !== 1 ? 's' : ''}</span>
            <Button size="icon" variant="ghost" className="w-6 h-6 hover:text-red-500" onClick={() => deleteCategory(cat.id)}>
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* Items */}
          {openCategories[cat.id] && (
            <div className="p-3 flex flex-col gap-3">
              {cat.items.map(item => (
                <div key={item.id} className="bg-white border border-gray-100 rounded-lg p-3 flex flex-col gap-2">
                  <div className="flex gap-2">
                    <Input
                      value={item.name}
                      onChange={e => updateItem(cat.id, item.id, { name: e.target.value })}
                      placeholder="Item name"
                      className="flex-1 h-8 text-sm"
                    />
                    <Input
                      value={item.price}
                      onChange={e => updateItem(cat.id, item.id, { price: e.target.value })}
                      placeholder="$0.00"
                      className="w-24 h-8 text-sm"
                    />
                    <Button size="icon" variant="ghost" className="w-8 h-8 hover:text-red-500 shrink-0" onClick={() => deleteItem(cat.id, item.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                  <Input
                    value={item.description}
                    onChange={e => updateItem(cat.id, item.id, { description: e.target.value })}
                    placeholder="Description (optional)"
                    className="h-8 text-sm"
                  />
                  <div className="flex gap-1.5">
                    {DIETARY_OPTIONS.map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleDietary(cat.id, item.id, tag, item.dietary)}
                        title={DIETARY_LABELS[tag]}
                        className={`text-xs px-2 py-0.5 rounded-full border font-medium transition-colors ${
                          item.dietary.includes(tag)
                            ? 'bg-green-100 border-green-300 text-green-700'
                            : 'border-gray-200 text-gray-400 hover:border-gray-300'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <Button size="sm" variant="outline" className="w-full text-xs" onClick={() => addItem(cat.id)}>
                <Plus className="w-3.5 h-3.5 mr-1" /> Add Item
              </Button>
            </div>
          )}
        </div>
      ))}

      <Button variant="outline" onClick={addCategory} className="w-full">
        <Plus className="w-4 h-4 mr-2" /> Add Category
      </Button>
    </div>
  )
}
