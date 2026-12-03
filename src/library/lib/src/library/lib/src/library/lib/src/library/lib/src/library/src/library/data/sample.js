// SAMPLE CONTENT so the layout can be reviewed. Everything here is a placeholder.
// Once Supabase is connected, the live site shows your real content from the database
// and these samples are no longer used.
//
// Fields: slug, category (poetry | article | biography | folk | resource), subcategory
// (folk: songs | proverbs | stories | traditions; resource: pdf | video | link),
// language (rohingya | english | arabic), dir (ltr | rtl), script (latin | hanifi | arabic),
// title, author_slug, excerpt, body, tags, url (resources only), published_at.

export const SAMPLE_AUTHORS = [
  { slug: 'sample-author-one', name: '[SAMPLE] Author One', bio: 'Placeholder biography. Replace with the real author\'s short bio.', photo_url: '' },
  { slug: 'sample-author-two', name: '[SAMPLE] Author Two', bio: 'Placeholder biography. Replace with the real author\'s short bio.', photo_url: '' },
  { slug: 'sample-author-three', name: '[SAMPLE] Author Three', bio: 'Placeholder biography. Replace with the real author\'s short bio.', photo_url: '' },
]

const base = { dir: 'ltr', script: 'latin', tags: ['sample'], url: '', published_at: '2026-01-01' }

export const SAMPLE_WORKS = [
  // ---- Poetry
  {
    ...base, slug: 'sample-rohingya-poem', category: 'poetry', subcategory: '', language: 'rohingya',
    title: '[SAMPLE] Rohingya poem title', author_slug: 'sample-author-one',
    excerpt: 'Placeholder. A Rohingya poem will appear here.',
    body: '[Rohingya poem text goes here]\n[Each line stays on its own line]\n[Replace this sample with real, permitted work]',
    tags: ['sample', 'ghazal'],
  },
  {
    ...base, slug: 'sample-english-poem', category: 'poetry', subcategory: '', language: 'english',
    title: '[SAMPLE] An English poem title', author_slug: 'sample-author-two',
    excerpt: 'Placeholder lines to show how a poem card looks.',
    body: 'This is placeholder text,\nwritten only to show the layout.\nReplace it with a real poem\nfrom an author who gave permission.',
    tags: ['sample', 'heritage'],
  },
  {
    ...base, slug: 'sample-arabic-script-poem', category: 'poetry', subcategory: '', language: 'rohingya', dir: 'rtl', script: 'arabic',
    title: '[SAMPLE] Right-to-left poem', author_slug: 'sample-author-three',
    excerpt: 'Shows how right-to-left (Arabic-script) poems are laid out.',
    body: '[Right-to-left poem text goes here]\n[Set dir = rtl and script = arabic or hanifi]',
    tags: ['sample', 'nasheed'],
  },
  // ---- Articles
  {
    ...base, slug: 'sample-article-language', category: 'article', subcategory: '', language: 'english',
    title: '[SAMPLE] Why language matters for heritage', author_slug: 'sample-author-one',
    excerpt: 'Placeholder article about preserving the Rohingya language.',
    body: 'This is a placeholder article.\n\nUse blank lines between paragraphs. Replace this text with a real article written for ARCA or shared with permission.',
    tags: ['sample', 'language'],
  },
  {
    ...base, slug: 'sample-article-history', category: 'article', subcategory: '', language: 'english',
    title: '[SAMPLE] A short history article', author_slug: 'sample-author-two',
    excerpt: 'Placeholder article about Arakan history.',
    body: 'Placeholder text.\n\nAny historical claims must be checked and sourced before real publishing.',
    tags: ['sample', 'history'],
  },
  // ---- Biography
  {
    ...base, slug: 'sample-biography-one', category: 'biography', subcategory: '', language: 'english',
    title: '[SAMPLE] Notable figure name', author_slug: 'sample-author-one',
    excerpt: 'Placeholder biography card.',
    body: 'Placeholder biography.\n\nFacts, dates and sources must be verified before publishing a real biography.',
    tags: ['sample'],
  },
  {
    ...base, slug: 'sample-biography-two', category: 'biography', subcategory: '', language: 'english',
    title: '[SAMPLE] Another notable figure', author_slug: 'sample-author-three',
    excerpt: 'Placeholder biography card.',
    body: 'Placeholder biography.\n\nVerify all facts before publishing.',
    tags: ['sample'],
  },
  // ---- Folk
  {
    ...base, slug: 'sample-folk-song', category: 'folk', subcategory: 'songs', language: 'rohingya',
    title: '[SAMPLE] Folk song', author_slug: '',
    excerpt: 'Placeholder folk song entry.',
    body: '[Folk song text goes here]\n[Note where and from whom it was collected]',
    tags: ['sample'],
  },
  {
    ...base, slug: 'sample-folk-proverb', category: 'folk', subcategory: 'proverbs', language: 'rohingya',
    title: '[SAMPLE] Proverb', author_slug: '',
    excerpt: 'Placeholder proverb entry.',
    body: '[Proverb text goes here]\n\nMeaning: [explain the meaning in English]',
    tags: ['sample'],
  },
  {
    ...base, slug: 'sample-folk-story', category: 'folk', subcategory: 'stories', language: 'english',
    title: '[SAMPLE] Folk story', author_slug: '',
    excerpt: 'Placeholder folk story entry.',
    body: 'Placeholder story text.\n\nCollected from: [name of storyteller, with permission].',
    tags: ['sample'],
  },
  // ---- Resources
  {
    ...base, slug: 'sample-resource-pdf', category: 'resource', subcategory: 'pdf', language: 'english',
    title: '[SAMPLE] Alphabet learning sheet (PDF)', author_slug: '',
    excerpt: 'Placeholder learning material.', body: '', url: '#', tags: ['sample', 'language'],
  },
  {
    ...base, slug: 'sample-resource-video', category: 'resource', subcategory: 'video', language: 'rohingya',
    title: '[SAMPLE] Language lesson video', author_slug: '',
    excerpt: 'Placeholder video lesson. Link to the ARCA YouTube channel.', body: '', url: '#', tags: ['sample'],
  },
  {
    ...base, slug: 'sample-resource-link', category: 'resource', subcategory: 'link', language: 'english',
    title: '[SAMPLE] Helpful website', author_slug: '',
    excerpt: 'Placeholder link to an outside resource.', body: '', url: '#', tags: ['sample'],
  },
]
