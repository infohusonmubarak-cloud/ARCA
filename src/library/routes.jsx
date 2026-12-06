import { lazy, Suspense } from 'react'
import { Route } from 'react-router-dom'
import './library.css'
import LibraryLayout from './components/LibraryLayout'
import LibraryHome from './pages/LibraryHome'
import WorksList from './pages/WorksList'
import WorkDetail from './pages/WorkDetail'
import { AuthorsPage, AuthorDetail } from './pages/Authors'
import Resources from './pages/Resources'
import Submit from './pages/Submit'

// The admin page loads only when opened, so visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp'))

// Paste {libraryRoutes} inside your <Routes> in App.jsx (see LIBRARY-SETUP.md).
export const libraryRoutes = (
  <>
    <Route element={<LibraryLayout />}>
      <Route path="/library" element={<LibraryHome />} />

      <Route path="/poetry" element={<WorksList category="poetry" title="Poetry" desc="Poems and ghazals in Rohingya and English." crumbs={[{ label: 'Poetry' }]} />} />
      <Route path="/poetry/rohingya" element={<WorksList category="poetry" language="rohingya" title="Rohingya Poetry" desc="Poems and ghazals written in the Rohingya language." crumbs={[{ label: 'Poetry', to: '/poetry' }, { label: 'Rohingya' }]} />} />
      <Route path="/poetry/english" element={<WorksList category="poetry" language="english" title="English Poetry" desc="Poems in English about Rohingya life, history and hope." crumbs={[{ label: 'Poetry', to: '/poetry' }, { label: 'English' }]} />} />

      <Route path="/articles" element={<WorksList category="article" title="Articles" desc="Essays and research on language, history and culture." crumbs={[{ label: 'Articles' }]} />} />
      <Route path="/biography" element={<WorksList category="biography" title="Biography" desc="Life stories of people who shaped Rohingya culture. Facts and sources must be verified before publishing." crumbs={[{ label: 'Biography' }]} />} />
      <Route path="/folk-collections" element={<WorksList category="folk" title="Folk Collections" desc="Folk songs, proverbs, stories and traditions passed down through generations." crumbs={[{ label: 'Folk Collections' }]} />} />

      <Route path="/resources" element={<Resources />} />
      <Route path="/authors" element={<AuthorsPage />} />
      <Route path="/authors/:slug" element={<AuthorDetail />} />
      <Route path="/read/:slug" element={<WorkDetail />} />
      <Route path="/submit" element={<Submit />} />
    </Route>

    {/* Admin: /library-admin (kept separate from the existing /admin donations panel) */}
    <Route path="/library-admin" element={<Suspense fallback={<p className="p-24 text-slate-500">Loading…</p>}><AdminApp /></Suspense>} />
  </>
)
