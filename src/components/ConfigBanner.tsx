import { isSupabaseConfigured, normalizeEnv } from '../lib/supabase'
import { Card } from './ui/Card'

export function ConfigBanner() {
  const rawUrl = normalizeEnv(import.meta.env.VITE_SUPABASE_URL)
  const urlPareceRest = rawUrl?.toLowerCase().includes('/rest/v1')

  if (!isSupabaseConfigured) {
    return (
      <Card className="mb-4 border-amber-200 bg-amber-50">
        <p className="text-sm font-medium text-amber-900">Supabase no configurado</p>
        <p className="mt-1 text-xs text-amber-800">
          Copia <code className="rounded bg-amber-100 px-1">.env.example</code> a{' '}
          <code className="rounded bg-amber-100 px-1">.env</code>, ejecuta la
          migración en <code className="rounded bg-amber-100 px-1">supabase/migrations</code>{' '}
          y reinicia el servidor de desarrollo.
        </p>
      </Card>
    )
  }

  if (urlPareceRest) {
    return (
      <Card className="mb-4 border-amber-200 bg-amber-50">
        <p className="text-sm font-medium text-amber-900">URL de Supabase incorrecta</p>
        <p className="mt-1 text-xs text-amber-800">
          Usa solo la URL del proyecto, por ejemplo{' '}
          <code className="rounded bg-amber-100 px-1">https://abc123.supabase.co</code>
          , sin <code className="rounded bg-amber-100 px-1">/rest/v1</code>.
        </p>
      </Card>
    )
  }

  return null
}
