import { createClient } from '@supabase/supabase-js'

// These two values are PUBLIC by design (the "anon" key is safe in the browser).
// Your data is protected by the Row Level Security rules in supabase/schema.sql.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && key ? createClient(url, key) : null
export const hasSupabase = Boolean(supabase)
