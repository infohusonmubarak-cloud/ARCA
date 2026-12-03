// Today's Hijri (Islamic) date using the browser's built-in calendar. No library needed.
// Returns something like "22 Jumada II 1448".
export function hijriToday() {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).formatToParts(new Date())
    const get = (t) => parts.find((p) => p.type === t)?.value
    const year = (get('year') || '').replace(/\s*AH$/i, '')
    return `${get('day')} ${get('month')} ${year}`.trim()
  } catch {
    return ''
  }
}
