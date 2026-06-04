/** Convierte errores de PostgREST en Error estándar (catch solo veía el mensaje genérico). */
export function throwIfSupabaseError(
  error: { message: string; details?: string; hint?: string; code?: string } | null
): void {
  if (!error) return
  const parts = [error.message]
  if (error.details) parts.push(error.details)
  if (error.hint) parts.push(`Sugerencia: ${error.hint}`)
  throw new Error(parts.join(' — '))
}

export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) return error.message
  if (error && typeof error === 'object' && 'message' in error) {
    const msg = (error as { message: unknown }).message
    if (typeof msg === 'string' && msg) return msg
  }
  return fallback
}

/** Texto de ayuda según el error más habitual en producción. */
export function hintForSupabaseError(message: string): string | null {
  const m = message.toLowerCase()
  if (m.includes('does not exist') || m.includes('no existe')) {
    return 'Ejecuta en Supabase → SQL Editor el archivo supabase/migrations/001_initial_schema.sql'
  }
  if (m.includes('permission denied') || m.includes('row-level security')) {
    return 'Revisa las políticas RLS del SQL de migración o desactiva RLS en tablas de prueba.'
  }
  if (m.includes('invalid api key') || m.includes('jwt')) {
    return 'Comprueba VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en Vercel (Settings → Environment Variables) y haz Redeploy.'
  }
  if (m.includes('failed to fetch') || m.includes('network')) {
    return '¿Proyecto Supabase pausado? Reactívalo en el dashboard de Supabase.'
  }
  if (m.includes('pgrst125') || m.includes('invalid path')) {
    return 'VITE_SUPABASE_URL debe ser https://TU-PROYECTO.supabase.co (sin /rest/v1). Corrígelo en Vercel y en .env.'
  }
  return null
}
