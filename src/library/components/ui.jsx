import { Link } from 'react-router-dom'
import { Search, ChevronRight } from 'lucide-react'
import { CAT, LANG_LABEL } from '../lib/categories'

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>
)

export function SectionHeader({ cat, title, desc, crumbs = [] }) {
  const c = cat ? CAT[cat]?.c : null
  return (
    <div className="lib-fade mb-8">
      <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <Link to="/library" className="hover:text-teal-700">Library</Link>
        {crumbs.map((x) => (
          <span key={x.label} className="flex items-center gap-1">
            <ChevronRight size={14} />
            {x.to ? <Link to={x.to} className="hover:text-teal-700">{x.label}</Link> : <span className="text-slate-700">{x.label}</span>}
          </span>
        ))}
      </nav>
      <h1 className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h1>
      <div className={`mt-3 h-1 w-20 rounded-full ${c ? c.bar : 'bg-teal-600'}`} />
      {desc && <p className="mt-4 max-w-2xl text-slate-600">{desc}</p>}
    </div>
  )
}

export function SearchBox({ value, onChange, placeholder = 'Search…', dark = false }) {
  return (
    <label className="relative block w-full">
      <span className="sr-only">Search</span>
      <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`h-12 w-full rounded-full border pl-11 pr-4 text-base outline-none transition focus:ring-2 focus:ring-teal-500 ${
          dark ? 'border-white/20 bg-white text-slate-900' : 'border-slate-200 bg-white text-slate-900 shadow-sm'
        }`}
      />
    </label>
  )
}

export function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition sm:min-h-[36px] ${
        active ? 'bg-teal-700 text-white shadow' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-teal-50'
      }`}
    >
      {children}
    </button>
  )
}

export const Badge = ({ className = '', children }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}>{children}</span>
)

export const LangBadge = ({ language }) => (
  <Badge className="bg-slate-100 text-slate-700">{LANG_LABEL[language] || language}</Badge>
)

export function Empty({ title = 'Nothing here yet', text = 'New work is added regularly. Check back soon, or submit your own.' }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center">
      <p className="font-serif text-xl text-slate-800">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-slate-500">{text}</p>
      <Link to="/submit" className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-teal-700 px-6 font-semibold text-white hover:bg-teal-800">
        Submit Now
      </Link>
    </div>
  )
}

export function Skeletons({ n = 6 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="lib-skeleton h-44 rounded-2xl" />
      ))}
    </div>
  )
}

export const fontClass = (w) => (w.script === 'hanifi' ? 'font-hanifi' : w.script === 'arabic' ? 'font-arabic' : '')
