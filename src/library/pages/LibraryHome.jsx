import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Send } from 'lucide-react'
import { CATEGORIES } from '../lib/categories'
import { useLibrary, filterWorks } from '../lib/useLibrary'
import { SearchBox, Empty, Skeletons, fontClass, LangBadge } from '../components/ui'
import { WorkCard, AuthorCard } from '../components/Cards'

export default function LibraryHome() {
  const { works, authors, loading, authorBySlug } = useLibrary()
  const [q, setQ] = useState('')
  const searching = q.trim().length > 0
  const results = searching ? filterWorks(works, { q }) : []
  const featured = works.find((w) => w.category === 'poetry')
  const latest = works.filter((w) => w.category !== 'resource').slice(0, 3)
  const countFor = (slug) => works.filter((w) => w.author_slug === slug).length

  return (
    <div className="space-y-14">
      {/* Hero */}
      <section className="lib-fade relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
        <div className="lib-pattern absolute inset-0" aria-hidden />
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-saffron-400/30 blur-3xl" aria-hidden />
        <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-terracotta-500/30 blur-3xl" aria-hidden />
        <div className="relative max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-saffron-300">ARCA Library</p>
          <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">Words that keep a culture alive</h1>
          <p className="mt-4 text-lg text-teal-50/90">Poetry, articles, folk traditions and learning resources from the Rohingya community.</p>
          <div className="mt-7 max-w-xl">
            <SearchBox dark value={q} onChange={setQ} placeholder="Search poems, articles, authors…" />
          </div>
        </div>
      </section>

      {searching ? (
        <section>
          <h2 className="mb-5 font-serif text-2xl font-bold text-slate-900">Results for “{q}”</h2>
          {results.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((w, i) => (
                <WorkCard key={w.slug} work={w} delay={i * 40} authorName={authorBySlug(w.author_slug)?.name} />
              ))}
            </div>
          ) : (
            <Empty title="No matches" text="Try a different word, or browse a category below." />
          )}
        </section>
      ) : (
        <>
          {/* Categories */}
          <section>
            <h2 className="mb-5 font-serif text-2xl font-bold text-slate-900">Browse by category</h2>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {CATEGORIES.map((c, i) => {
                const Icon = c.icon
                return (
                  <Link
                    key={c.key}
                    to={c.path}
                    style={{ animationDelay: `${i * 60}ms` }}
                    className="lib-fade group relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <span className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${c.c.grad} text-white shadow`}>
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-slate-900">{c.label}</h3>
                    <p className="mt-1 hidden text-sm text-slate-500 sm:block">{c.blurb}</p>
                    <span className={`absolute right-4 top-4 opacity-0 transition group-hover:opacity-100 ${c.c.text}`}><ArrowRight size={18} /></span>
                  </Link>
                )
              })}
            </div>
          </section>

          {/* Featured poem */}
          {featured && (
            <section className="lib-fade grid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 md:grid-cols-5">
              <div className="bg-gradient-to-br from-saffron-400 to-terracotta-500 p-8 text-white md:col-span-2">
                <p className="text-sm font-semibold uppercase tracking-widest text-saffron-100">Featured poem</p>
                <h2 dir={featured.dir} className={`mt-3 font-serif text-2xl font-bold sm:text-3xl ${fontClass(featured)}`}>{featured.title}</h2>
                <div className="mt-4"><LangBadge language={featured.language} /></div>
              </div>
              <div className="p-8 md:col-span-3">
                <p dir={featured.dir} className={`whitespace-pre-line font-serif text-lg leading-relaxed text-slate-700 ${fontClass(featured)}`}>
                  {featured.body.split('\n').slice(0, 4).join('\n')}
                </p>
                <Link to={`/read/${featured.slug}`} className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-semibold text-terracotta-700 hover:underline">
                  Read the full poem <ArrowRight size={16} />
                </Link>
              </div>
            </section>
          )}

          {/* Latest */}
          <section>
            <div className="mb-5 flex items-end justify-between">
              <h2 className="font-serif text-2xl font-bold text-slate-900">Latest additions</h2>
            </div>
            {loading ? <Skeletons n={3} /> : latest.length ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {latest.map((w, i) => (
                  <WorkCard key={w.slug} work={w} delay={i * 60} authorName={authorBySlug(w.author_slug)?.name} />
                ))}
              </div>
            ) : <Empty />}
          </section>

          {/* Authors */}
          {authors.length > 0 && (
            <section>
              <div className="mb-5 flex items-end justify-between">
                <h2 className="font-serif text-2xl font-bold text-slate-900">Meet our authors</h2>
                <Link to="/authors" className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-indigo-700 hover:underline">
                  All authors <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {authors.slice(0, 4).map((a, i) => (
                  <AuthorCard key={a.slug} author={a} count={countFor(a.slug)} delay={i * 60} />
                ))}
              </div>
            </section>
          )}

          {/* Submit band */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-600 via-terracotta-500 to-saffron-500 p-8 text-white shadow-lg sm:p-12">
            <div className="lib-pattern absolute inset-0" aria-hidden />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-serif text-3xl font-bold">Have a poem, story or article to share?</h2>
                <p className="mt-2 text-terracotta-50">Send it to ARCA. Our team reads every submission before it is published.</p>
              </div>
              <Link to="/submit" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 text-lg font-bold text-terracotta-700 shadow hover:shadow-xl">
                <Send size={18} /> Submit Now
              </Link>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
