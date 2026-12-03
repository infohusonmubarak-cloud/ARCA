import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Share2, Check, Copy } from 'lucide-react'
import { CAT } from '../lib/categories'
import { useLibrary } from '../lib/useLibrary'
import { SectionHeader, LangBadge, Empty, fontClass } from '../components/ui'
import { WorkCard } from '../components/Cards'

const THEMES = {
  light: { label: 'Light', box: 'bg-white text-slate-800 ring-slate-200' },
  sepia: { label: 'Sepia', box: 'bg-saffron-50 text-saffron-950 ring-saffron-200' },
  dark: { label: 'Dark', box: 'bg-slate-900 text-slate-100 ring-slate-700' },
}
const SIZES = ['text-base', 'text-lg', 'text-xl', 'text-2xl']

export default function WorkDetail() {
  const { slug } = useParams()
  const { works, loading, authorBySlug } = useLibrary()
  const [size, setSize] = useState(1)
  const [theme, setTheme] = useState('light')
  const [copied, setCopied] = useState(false)

  const work = works.find((w) => w.slug === slug)
  if (!work) {
    return loading ? <div className="lib-skeleton h-64 rounded-2xl" /> : (
      <Empty title="We couldn't find that piece" text="It may have been moved or removed. Try the library home." />
    )
  }

  const cat = CAT[work.category]
  const author = authorBySlug(work.author_slug)
  const more = works.filter((w) => w.author_slug && w.author_slug === work.author_slug && w.slug !== work.slug).slice(0, 3)
  const isPoem = work.category === 'poetry' || work.category === 'folk'

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: work.title, url })
      else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      }
    } catch { /* user cancelled sharing */ }
  }

  return (
    <article>
      <SectionHeader cat={work.category} title={work.title} crumbs={[{ label: cat.label, to: cat.path }, { label: 'Reading' }]} />

      <div className="mb-5 flex flex-wrap items-center gap-3 text-sm">
        <span className={`rounded-full px-3 py-1 font-semibold ${cat.c.chip}`}>{cat.label}</span>
        <LangBadge language={work.language} />
        {author && <Link to={`/authors/${author.slug}`} className="font-semibold text-indigo-700 hover:underline">by {author.name}</Link>}
        {work.published_at && <span className="text-slate-400">{new Date(work.published_at).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</span>}
      </div>

      {/* Reading controls */}
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Reading options">
        <div className="inline-flex overflow-hidden rounded-full ring-1 ring-slate-200">
          <button onClick={() => setSize((s) => Math.max(0, s - 1))} aria-label="Smaller text" className="min-h-[44px] bg-white px-4 text-sm font-bold hover:bg-slate-50">A−</button>
          <button onClick={() => setSize((s) => Math.min(SIZES.length - 1, s + 1))} aria-label="Larger text" className="min-h-[44px] border-l border-slate-200 bg-white px-4 text-lg font-bold hover:bg-slate-50">A+</button>
        </div>
        <div className="inline-flex overflow-hidden rounded-full ring-1 ring-slate-200">
          {Object.entries(THEMES).map(([k, t]) => (
            <button key={k} onClick={() => setTheme(k)} aria-pressed={theme === k}
              className={`min-h-[44px] px-4 text-sm font-semibold ${theme === k ? 'bg-teal-700 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
              {t.label}
            </button>
          ))}
        </div>
        <button onClick={share} className="ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold ring-1 ring-slate-200 hover:bg-slate-50">
          {copied ? <><Check size={16} /> Link copied</> : navigator.share ? <><Share2 size={16} /> Share</> : <><Copy size={16} /> Copy link</>}
        </button>
      </div>

      <div
        dir={work.dir}
        className={`lib-fade rounded-3xl p-6 shadow-sm ring-1 sm:p-10 ${THEMES[theme].box} ${fontClass(work)}`}
      >
        <div
          className={`mx-auto max-w-prose ${SIZES[size]} ${isPoem ? 'whitespace-pre-line text-center font-serif leading-loose' : 'space-y-5 leading-8'}`}
        >
          {isPoem
            ? work.body
            : work.body.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>

      {more.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 font-serif text-2xl font-bold text-slate-900">More by {author?.name}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((w, i) => <WorkCard key={w.slug} work={w} delay={i * 50} authorName={author?.name} />)}
          </div>
        </section>
      )}
    </article>
  )
}
