import { useState } from 'react'
import { filterWorks, useLibrary } from '../lib/useLibrary'
import { SectionHeader, SearchBox, Empty, Skeletons } from '../components/ui'
import { ResourceRow } from '../components/Cards'

const GROUPS = [
  { key: 'pdf', title: 'Documents (PDF)' },
  { key: 'video', title: 'Videos' },
  { key: 'link', title: 'Helpful links' },
]

export default function Resources() {
  const { works, loading } = useLibrary()
  const [q, setQ] = useState('')
  const list = filterWorks(works, { category: 'resource', q })
  return (
    <div>
      <SectionHeader cat="resource" title="Resources" desc="Learning materials and useful links for students, teachers and families." crumbs={[{ label: 'Resources' }]} />
      <div className="mb-8"><SearchBox value={q} onChange={setQ} placeholder="Search resources…" /></div>
      {loading ? <Skeletons n={3} /> : list.length ? (
        <div className="space-y-10">
          {GROUPS.map((g) => {
            const items = list.filter((w) => w.subcategory === g.key)
            if (!items.length) return null
            return (
              <section key={g.key}>
                <h2 className="mb-4 font-serif text-xl font-bold text-slate-900">{g.title}</h2>
                <div className="space-y-3">{items.map((w, i) => <ResourceRow key={w.slug} work={w} delay={i * 40} />)}</div>
              </section>
            )
          })}
        </div>
      ) : <Empty title="No resources yet" />}
    </div>
  )
}
