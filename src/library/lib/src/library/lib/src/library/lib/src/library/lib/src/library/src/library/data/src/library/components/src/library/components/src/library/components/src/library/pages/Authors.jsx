import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLibrary } from '../lib/useLibrary'
import { SectionHeader, SearchBox, Empty, Skeletons } from '../components/ui'
import { AuthorCard, WorkCard } from '../components/Cards'

export function AuthorsPage() {
  const { authors, works, loading } = useLibrary()
  const [q, setQ] = useState('')
  const list = authors.filter((a) => `${a.name} ${a.bio}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div>
      <SectionHeader cat="authors" title="Authors" desc="The writers, poets and storytellers behind the library." crumbs={[{ label: 'Authors' }]} />
      <div className="mb-6"><SearchBox value={q} onChange={setQ} placeholder="Search authors…" /></div>
      {loading ? <Skeletons n={4} /> : list.length ? (
        <div className="grid gap-5 md:grid-cols-2">
          {list.map((a, i) => (
            <AuthorCard key={a.slug} author={a} delay={i * 50} count={works.filter((w) => w.author_slug === a.slug).length} />
          ))}
        </div>
      ) : <Empty title="No authors found" />}
    </div>
  )
}

export function AuthorDetail() {
  const { slug } = useParams()
  const { authors, works, loading } = useLibrary()
  const author = authors.find((a) => a.slug === slug)
  if (!author) return loading ? <div className="lib-skeleton h-48 rounded-2xl" /> : <Empty title="Author not found" text="Try the authors list." />
  const theirs = works.filter((w) => w.author_slug === author.slug)
  return (
    <div>
      <SectionHeader cat="authors" title={author.name} desc={author.bio} crumbs={[{ label: 'Authors', to: '/authors' }, { label: author.name }]} />
      <h2 className="mb-5 font-serif text-2xl font-bold text-slate-900">Works</h2>
      {theirs.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {theirs.map((w, i) => <WorkCard key={w.slug} work={w} delay={i * 50} authorName={author.name} />)}
        </div>
      ) : <Empty title="No published works yet" />}
      <Link to="/authors" className="mt-8 inline-flex min-h-[44px] items-center font-semibold text-indigo-700 hover:underline">← All authors</Link>
    </div>
  )
}
