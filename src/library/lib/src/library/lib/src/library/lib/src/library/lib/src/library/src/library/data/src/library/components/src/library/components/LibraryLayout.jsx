import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Home, ChevronDown, Send } from 'lucide-react'
import { CATEGORIES } from '../lib/categories'
import { hijriToday } from '../lib/hijri'
import { Container } from './ui'

// Wraps every Library page: a coloured sub-navigation (pills on desktop,
// an app-style slide-in menu on phones) and a bottom "Submit" bar on phones.
export default function LibraryLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // close the menu whenever the page changes
  useEffect(() => setOpen(false), [pathname])

  // stop the page behind the menu from scrolling
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => window.scrollTo(0, 0), [pathname])

  return (
    <div className="bg-gradient-to-b from-teal-50/70 via-white to-saffron-50/40">
      {/* Dark band: the site navbar is transparent at the top and has white text */}
      <div className="h-[72px] bg-teal-950 md:h-24" aria-hidden="true" />
      {/* Sub navigation */}
      <div className="border-b border-slate-200/80 bg-white/80 backdrop-blur">
        <Container className="flex items-center gap-3 py-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open library menu"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal-700 px-4 font-semibold text-white md:hidden"
          >
            <Menu size={18} /> Library menu
          </button>

          <nav aria-label="Library" className="hidden flex-wrap items-center gap-2 md:flex">
            <NavLink to="/library" end className={pill}>Library</NavLink>
            {CATEGORIES.map((c) => (
              <NavLink key={c.key} to={c.path} className={pill}>{c.label}</NavLink>
            ))}
          </nav>

          <Link to="/submit" className="ml-auto hidden min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-terracotta-500 to-red-600 px-5 font-semibold text-white shadow hover:shadow-lg md:inline-flex">
            <Send size={16} /> Submit Now
          </Link>
        </Container>
      </div>

      <main className="py-8 sm:py-10">
        <Container><Outlet /></Container>
      </main>

      {/* Phone bottom bar */}
      <nav data-lib-bar aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden">
        {[
          { to: '/library', label: 'Library', icon: Home },
          { to: '/poetry', label: 'Poetry', icon: CATEGORIES[0].icon },
          { to: '/authors', label: 'Authors', icon: CATEGORIES[5].icon },
          { to: '/submit', label: 'Submit', icon: Send },
        ].map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-xs font-semibold ${isActive ? 'text-teal-700' : 'text-slate-500'}`}>
            <Icon size={20} /> {label}
          </NavLink>
        ))}
      </nav>

      {open && <Drawer onClose={() => setOpen(false)} />}
    </div>
  )
}

const pill = ({ isActive }) =>
  `inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-semibold transition ${
    isActive ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-teal-50'
  }`

function Drawer({ onClose }) {
  const [expanded, setExpanded] = useState('poetry')
  const hijri = hijriToday()
  return (
    <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Library menu">
      <button aria-label="Close menu" onClick={onClose} className="absolute inset-0 bg-slate-900/50" />
      <div className="lib-drawer absolute left-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <span className="font-serif text-lg font-bold text-teal-800">ARCA Library</span>
          <button onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-slate-100">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2">
          <DrawerLink to="/" icon={Home} label="Home" />
          <DrawerLink to="/library" icon={CATEGORIES[0].icon} label="Library home" />
          {CATEGORIES.map((c) => {
            const Icon = c.icon
            if (!c.children) return <DrawerLink key={c.key} to={c.path} icon={Icon} label={c.label} />
            const isOpen = expanded === c.key
            return (
              <div key={c.key} className="border-b border-slate-100">
                <button
                  onClick={() => setExpanded(isOpen ? '' : c.key)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center gap-4 text-left"
                >
                  <IconTile icon={Icon} />
                  <span className="flex-1 text-lg font-medium text-slate-900">{c.label}</span>
                  <ChevronDown size={18} className={`text-teal-700 transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="mb-3 ml-5 border-l-2 border-teal-200 pl-5">
                    {c.children.map((ch) => (
                      <Link key={ch.path} to={ch.path} className="flex min-h-[44px] items-center text-base text-teal-800 hover:underline">
                        {ch.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
          <DrawerLink to="/about" icon={Home} label="About ARCA" />
        </div>

        <div className="space-y-3 border-t border-slate-100 p-4">
          {hijri && (
            <div className="rounded-xl bg-teal-50 py-3 text-center">
              <p className="font-serif text-lg font-semibold text-teal-800">{hijri} AH</p>
            </div>
          )}
          <Link to="/submit" className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-teal-700 text-lg font-semibold text-white hover:bg-teal-800">
            <Send size={18} /> Submit Now
          </Link>
        </div>
      </div>
    </div>
  )
}

const IconTile = ({ icon: Icon }) => (
  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
    <Icon size={20} />
  </span>
)

function DrawerLink({ to, icon, label }) {
  return (
    <Link to={to} className="flex min-h-[56px] items-center gap-4 border-b border-slate-100">
      <IconTile icon={icon} />
      <span className="text-lg font-medium text-slate-900">{label}</span>
    </Link>
  )
}
