import { useRef, useState } from 'react'
import { CheckCircle2, Send, ShieldCheck } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { SectionHeader } from '../components/ui'

// Where submissions go if Supabase is not connected yet.
const FALLBACK_EMAIL = 'arakanrohingyaculturalassociat@gmail.com'

const TYPES = [
  { v: 'poem', l: 'Poem or ghazal' },
  { v: 'article', l: 'Article or essay' },
  { v: 'folk', l: 'Folk song, proverb or story' },
  { v: 'biography', l: 'Biography' },
  { v: 'other', l: 'Something else' },
]

const field = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-200'
const empty = { name: '', email: '', type: 'poem', language: 'rohingya', title: '', body: '', link: '', consent: false, website: '' }

export default function Submit() {
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | mailto | error
  const openedAt = useRef(Date.now())

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email.'
    if (f.title.trim().length < 2) e.title = 'Please give your work a title.'
    if (f.body.trim().length < 10 && !f.link.trim()) e.body = 'Paste your text, or add a link to the file.'
    if (!f.consent) e.consent = 'Please confirm this is your own work and you allow ARCA to publish it.'
    return e
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    // Spam checks: hidden field must stay empty, and real people take more than 3 seconds.
    if (f.website || Date.now() - openedAt.current < 3000) return
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    if (!supabase) {
      const subject = encodeURIComponent(`ARCA submission: ${f.title}`)
      const body = encodeURIComponent(
        `Name: ${f.name}\nEmail: ${f.email}\nType: ${f.type}\nLanguage: ${f.language}\nTitle: ${f.title}\nLink: ${f.link}\n\n${f.body}\n\nI confirm this is my own work and I allow ARCA to publish it.`
      )
      window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${body}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    const { error } = await supabase.from('submissions').insert({
      name: f.name.trim(),
      email: f.email.trim(),
      type: f.type,
      language: f.language,
      title: f.title.trim(),
      body: f.body.trim(),
      link: f.link.trim(),
      consent: true,
    })
    if (error) {
      console.warn('Submission failed', error)
      setStatus('error')
    } else {
      setStatus('done')
      setF(empty)
    }
  }

  if (status === 'done' || status === 'mailto') {
    return (
      <div className="lib-fade mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-lg ring-1 ring-slate-200">
        <CheckCircle2 size={56} className="mx-auto text-teal-600" />
        <h1 className="mt-4 font-serif text-3xl font-bold text-slate-900">Thank you!</h1>
        <p className="mt-3 text-slate-600">
          {status === 'done'
            ? 'Your work was received. Our team will read it and contact you before anything is published.'
            : 'Your email app should have opened with your submission. Please press Send there to finish.'}
        </p>
        <button onClick={() => setStatus('idle')} className="mt-6 min-h-[44px] rounded-full bg-teal-700 px-6 font-semibold text-white hover:bg-teal-800">
          Submit another
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <SectionHeader title="Submit your work" desc="Share a poem, article, folk item or biography with ARCA. Every submission is reviewed by our team before it is published." crumbs={[{ label: 'Submit' }]} />

      <form onSubmit={onSubmit} noValidate className="lib-fade space-y-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        {/* Honeypot: hidden from people, bots fill it in */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" error={errors.name}><input className={field} value={f.name} onChange={set('name')} autoComplete="name" /></Field>
          <Field label="Your email" error={errors.email}><input type="email" className={field} value={f.email} onChange={set('email')} autoComplete="email" /></Field>
          <Field label="What are you sending?">
            <select className={field} value={f.type} onChange={set('type')}>{TYPES.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}</select>
          </Field>
          <Field label="Language">
            <select className={field} value={f.language} onChange={set('language')}>
              <option value="rohingya">Rohingya</option><option value="english">English</option><option value="arabic">Arabic</option><option value="other">Other</option>
            </select>
          </Field>
        </div>

        <Field label="Title" error={errors.title}><input className={field} value={f.title} onChange={set('title')} /></Field>
        <Field label="Your text" error={errors.body} hint="Paste it here. Keep line breaks for poems.">
          <textarea rows={9} className={field} value={f.body} onChange={set('body')} />
        </Field>
        <Field label="Link to a file (optional)" hint="For PDFs, audio or video: share a Google Drive or YouTube link.">
          <input type="url" className={field} value={f.link} onChange={set('link')} placeholder="https://" />
        </Field>

        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={f.consent} onChange={set('consent')} className="mt-1 h-5 w-5 rounded border-slate-300 text-teal-700 focus:ring-teal-600" />
            <span className="text-sm text-slate-700">I confirm this is my own work, and I allow ARCA to publish it on this website.</span>
          </label>
          {errors.consent && <p className="mt-2 text-sm text-red-600" role="alert">{errors.consent}</p>}
        </div>

        {status === 'error' && (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700" role="alert">
            Sorry, something went wrong. Please try again, or email us at {FALLBACK_EMAIL}.
          </p>
        )}

        <button type="submit" disabled={status === 'sending'} className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-700 to-teal-600 text-lg font-semibold text-white shadow hover:shadow-lg disabled:opacity-60">
          <Send size={18} /> {status === 'sending' ? 'Sending…' : 'Submit Now'}
        </button>
        <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-500">
          <ShieldCheck size={14} /> Your email is kept private and used only to contact you about your submission.
        </p>
      </form>
    </div>
  )
}

function Field({ label, hint, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-800">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
      {error && <span className="mt-1 block text-sm text-red-600" role="alert">{error}</span>}
    </label>
  )
}
