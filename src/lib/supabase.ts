import { createClient } from '@supabase/supabase-js'

/** Quita espacios, retornos de carro (Windows) y /rest/v1 si se pegó la URL completa. */
export function normalizeEnv(value: string | undefined): string | undefined {
  if (value == null || value === '') return undefined
  return value.replace(/\r/g, '').trim()
}

export function normalizeSupabaseUrl(url: string | undefined): string | undefined {
  const clean = normalizeEnv(url)
  if (!clean) return undefined
  return clean.replace(/\/+$/, '').replace(/\/rest\/v1$/i, '')
}

const supabaseUrl = normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL)
const supabaseAnonKey = normalizeEnv(import.meta.env.VITE_SUPABASE_ANON_KEY)

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null

export function requireSupabase() {
  if (!supabase) {
    throw new Error(
      'Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env'
    )
  }
  return supabase
}
