import { Link } from 'react-router-dom'
import { FileText, Video, Link2, ExternalLink, ArrowRight } from 'lucide-react'
import { CAT } from '../lib/categories'
import { LangBadge, fontClass } from './ui'

export function WorkCard({ work, authorName, delay = 0 }) {
  const cat = CAT[work.category]
  const c = cat.c
  return (
    <Link
      to={`/read/${work.slug}`}
      style={{ animationDelay: `${delay}ms` }}
      className="lib-fade group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <span className={`h-1.5 w-full ${c.bar}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${c.chip}`}>{cat.label}</span>
          <LangBadge language={work.language} />
        </div>
        <h3 dir={work.dir} className={`font-serif text-xl font-semibold leading-snug text-slate-900 group-hover:text-teal-800 ${fontClass(work)}`}>
          {work.title}
        </h3>
        <p dir={work.dir} className={`mt-2 line-clamp-3 text-sm text-slate-600 ${fontClass(work)}`}>{work.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="text-slate-500">{authorName || ' '}</span>
          <span className={`inline-flex items-center gap-1 font-semibold ${c.text}`}>
            Read <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function AuthorCard({ author, count = 0, delay = 0 }) {
  const initials = author.name.replace(/\[.*?\]\s*/g, '').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
  return (
    <Link
      to={`/authors/${author.slug}`}
      style={{ animationDelay: `${delay}ms` }}
      className="lib-fade group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {author.photo_url ? (
        <img src={author.photo_url} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" />
      ) : (
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-serif text-xl font-bold text-white">
          {initials || 'A'}
        </span>
      )}
      <div className="min-w-0">
        <h3 className="truncate font-serif text-lg font-semibold text-slate-900 group-hover:text-indigo-700">{author.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-600">{author.bio}</p>
        <p className="mt-2 text-xs font-semibold text-indigo-700">{count} {count === 1 ? 'work' : 'works'}</p>
      </div>
    </Link>
  )
}

const RES_ICON = { pdf: FileText, video: Video, link: Link2 }
export function ResourceRow({ work, delay = 0 }) {
  const Icon = RES_ICON[work.subcategory] || ExternalLink
  const disabled = !work.url || work.url === '#'
  return (
    <a
      href={disabled ? undefined : work.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ animationDelay: `${delay}ms` }}
      className="lib-fade group flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700">
        <Icon size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-slate-900 group-hover:text-teal-700">{work.title}</span>
        <span className="block truncate text-sm text-slate-500">{work.excerpt}</span>
      </span>
      <ExternalLink size={18} className="shrink-0 text-slate-400" />
    </a>
  )
}
