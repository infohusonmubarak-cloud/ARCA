import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CAT, FOLK_TYPES } from '../lib/categories'
import { useLibrary, filterWorks, allTags } from '../lib/useLibrary'
import { SectionHeader, SearchBox, Chip, Empty, Skeletons } from '../components/ui'
import { WorkCard } from '../components/Cards'

// One page component powers Poetry, Articles, Biography and Folk Collections.
export default function WorksList({ category, title, desc, language: fixedLanguage, crumbs = [] }) {
  const { works, loading, authorBySlug } = useLibrary()
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('')
  const [lang, setLang] = useState('')

  const type = params.get('type') || '' // folk collection sub-type
  const language = fixedLanguage || lang
  const base = filterWorks(works, { category, language: fixedLanguage })
  const tags = allTags(base)
  const list = filterWorks(works, { category, language, subcategory: category === 'folk' ? type : '', q, tag })

  return (
    <div>
      <SectionHeader cat={category} title={title} desc={desc} crumbs={crumbs} />

      <div className="mb-6 space-y-4">
        <SearchBox value={q} onChange={setQ} placeholder={`Search ${CAT[category].label.toLowerCase()}…`} />

        <div className="flex flex-wrap gap-2">
          {category === 'poetry' && !fixedLanguage && (
            <>
              <Chip active={!lang} onClick={() => setLang('')}>All languages</Chip>
              <Chip active={lang === 'rohingya'} onClick={() => setLang('rohingya')}>Rohingya</Chip>
              <Chip active={lang === 'english'} onClick={() => setLang('english')}>English</Chip>
            </>
          )}
          {category === 'folk' && (
            <>
              <Chip active={!type} onClick={() => setParams({})}>All</Chip>
              {FOLK_TYPES.map((t) => (
                <Chip key={t.key} active={type === t.key} onClick={() => setParams({ type: t.key })}>{t.label}</Chip>
              ))}
            </>
          )}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2" aria-label="Filter by tag">
            {tags.map((t) => (
              <Chip key={t} active={tag === t} onClick={() => setTag(tag === t ? '' : t)}>#{t}</Chip>
            ))}
          </div>
        )}
      </div>

      {loading ? (
        <Skeletons />
      ) : list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((w, i) => (
            <WorkCard key={w.slug} work={w} delay={i * 50} authorName={authorBySlug(w.author_slug)?.name} />
          ))}
        </div>
      ) : (
        <Empty />
      )}
    </div>
  )
}
