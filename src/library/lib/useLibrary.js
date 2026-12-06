import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { SAMPLE_WORKS, SAMPLE_AUTHORS } from '../data/sample'

// Loads works + authors.
// - Supabase not configured, or it errors  -> shows the SAMPLE content (so the site never looks broken)
// - Supabase works                         -> shows ONLY your real, published content (even if empty)
let cache = null

const clean = (w) => ({
  ...w,
  tags: Array.isArray(w.tags) ? w.tags : [],
  subcategory: w.subcategory || '',
  author_slug: w.author_slug || '',
  url: w.url || '',
  dir: w.dir || 'ltr',
  script: w.script || 'latin',
})

export function useLibrary() {
  const [state, setState] = useState(
    cache || { works: SAMPLE_WORKS, authors: SAMPLE_AUTHORS, loading: Boolean(supabase), live: false }
  )

  useEffect(() => {
    if (!supabase || cache) return
    let cancelled = false
    ;(async () => {
      try {
        const [w, a] = await Promise.all([
          supabase.from('works').select('*').eq('status', 'published').order('published_at', { ascending: false }),
          supabase.from('authors').select('*').order('name'),
        ])
        if (cancelled) return
        if (w.error || a.error) throw w.error || a.error
        cache = { works: (w.data || []).map(clean), authors: a.data || [], loading: false, live: true }
        setState(cache)
      } catch (err) {
        console.warn('Library: could not load from Supabase, showing sample content.', err)
        if (!cancelled) setState((s) => ({ ...s, loading: false }))
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const authorBySlug = (slug) => state.authors.find((x) => x.slug === slug)
  return { ...state, authorBySlug }
}

export function filterWorks(works, { category, language, subcategory, q, tag }) {
  const needle = (q || '').trim().toLowerCase()
  return works.filter((w) => {
    if (category && w.category !== category) return false
    if (language && w.language !== language) return false
    if (subcategory && w.subcategory !== subcategory) return false
    if (tag && !w.tags.includes(tag)) return false
    if (needle) {
      const hay = `${w.title} ${w.excerpt} ${w.body} ${w.tags.join(' ')}`.toLowerCase()
      if (!hay.includes(needle)) return false
    }
    return true
  })
}

export const allTags = (works) => [...new Set(works.flatMap((w) => w.tags))].filter((t) => t !== 'sample').sort()
