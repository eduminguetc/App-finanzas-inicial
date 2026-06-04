import { requireSupabase } from '../lib/supabase'
import { throwIfSupabaseError } from '../lib/supabaseErrors'
import type { HuchaProyecto } from '../types/database'
import { mapRowNumbers } from '../utils/calculations'

function mapHucha(row: Record<string, unknown>): HuchaProyecto {
  return mapRowNumbers(row as unknown as HuchaProyecto, [
    'monto_objetivo',
    'monto_acumulado',
  ])
}

export async function fetchHuchas(): Promise<HuchaProyecto[]> {
  const { data, error } = await requireSupabase()
    .from('huchas_proyectos')
    .select('*')
    .order('nombre')

  throwIfSupabaseError(error)
  return (data ?? []).map(mapHucha)
}

export async function crearHucha(input: {
  nombre: string
  monto_objetivo: number
}): Promise<HuchaProyecto> {
  const { data, error } = await requireSupabase()
    .from('huchas_proyectos')
    .insert({ monto_acumulado: 0, ...input })
    .select()
    .single()

  throwIfSupabaseError(error)
  return mapHucha(data)
}

export async function actualizarHucha(
  id: string,
  patch: Partial<Pick<HuchaProyecto, 'nombre' | 'monto_objetivo' | 'monto_acumulado'>>
): Promise<HuchaProyecto> {
  const { data, error } = await requireSupabase()
    .from('huchas_proyectos')
    .update(patch)
    .eq('id', id)
    .select()
    .single()

  throwIfSupabaseError(error)
  return mapHucha(data)
}
