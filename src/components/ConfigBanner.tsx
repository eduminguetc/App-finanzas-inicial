import { isSupabaseConfigured } from '../lib/supabase'
import { Card } from './ui/Card'

export function ConfigBanner() {
  if (isSupabaseConfigured) return null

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
