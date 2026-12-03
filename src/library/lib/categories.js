import { Feather, Newspaper, User, Scroll, Archive, Users } from 'lucide-react'

// Full class names are written out so Tailwind can see them.
export const CATEGORIES = [
  {
    key: 'poetry',
    label: 'Poetry',
    path: '/poetry',
    icon: Feather,
    blurb: 'Poems and ghazals in Rohingya and English.',
    c: { bar: 'bg-teal-600', soft: 'bg-teal-50', text: 'text-teal-700', chip: 'bg-teal-100 text-teal-800', grad: 'from-teal-600 to-teal-700' },
    children: [
      { label: 'Rohingya Poetry', path: '/poetry/rohingya' },
      { label: 'English Poetry', path: '/poetry/english' },
    ],
  },
  {
    key: 'article',
    label: 'Articles',
    path: '/articles',
    icon: Newspaper,
    blurb: 'Essays and research on language, history and culture.',
    c: { bar: 'bg-terracotta-600', soft: 'bg-terracotta-50', text: 'text-terracotta-700', chip: 'bg-terracotta-100 text-terracotta-800', grad: 'from-terracotta-500 to-red-600' },
  },
  {
    key: 'biography',
    label: 'Biography',
    path: '/biography',
    icon: User,
    blurb: 'Stories of people who shaped Rohingya culture.',
    c: { bar: 'bg-rose-600', soft: 'bg-rose-50', text: 'text-rose-700', chip: 'bg-rose-100 text-rose-800', grad: 'from-rose-500 to-pink-600' },
  },
  {
    key: 'folk',
    label: 'Folk Collections',
    path: '/folk-collections',
    icon: Scroll,
    blurb: 'Folk songs, proverbs, stories and traditions.',
    c: { bar: 'bg-saffron-500', soft: 'bg-saffron-50', text: 'text-saffron-700', chip: 'bg-saffron-100 text-saffron-800', grad: 'from-saffron-400 to-terracotta-500' },
    children: [
      { label: 'Folk Songs', path: '/folk-collections?type=songs' },
      { label: 'Proverbs', path: '/folk-collections?type=proverbs' },
      { label: 'Stories', path: '/folk-collections?type=stories' },
      { label: 'Traditions', path: '/folk-collections?type=traditions' },
    ],
  },
  {
    key: 'resource',
    label: 'Resources',
    path: '/resources',
    icon: Archive,
    blurb: 'Learning materials, PDFs, videos and links.',
    c: { bar: 'bg-teal-600', soft: 'bg-teal-50', text: 'text-teal-700', chip: 'bg-teal-100 text-teal-800', grad: 'from-teal-500 to-cyan-600' },
  },
  {
    key: 'authors',
    label: 'Authors',
    path: '/authors',
    icon: Users,
    blurb: 'The writers and poets behind the work.',
    c: { bar: 'bg-indigo-600', soft: 'bg-indigo-50', text: 'text-indigo-700', chip: 'bg-indigo-100 text-indigo-800', grad: 'from-indigo-500 to-violet-600' },
  },
]

export const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]))

export const FOLK_TYPES = [
  { key: 'songs', label: 'Folk Songs' },
  { key: 'proverbs', label: 'Proverbs' },
  { key: 'stories', label: 'Stories' },
  { key: 'traditions', label: 'Traditions' },
]

export const LANG_LABEL = { rohingya: 'Rohingya', english: 'English', arabic: 'Arabic' }
