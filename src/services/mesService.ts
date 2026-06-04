import { requireSupabase } from '../lib/supabase'
import { throwIfSupabaseError } from '../lib/supabaseErrors'
import type { Categoria, Mes, TipoGasto } from '../types/database'
import { mapRowNumbers, mesAnteriorISO } from '../utils/calculations'

function mapMes(row: Record<string, unknown>): Mes {
  return mapRowNumbers(row as unknown as Mes, [
    'ingreso_estimado',
    'meta_preahorro_porcentaje',
  ])
}

function mapCategoria(row: Record<string, unknown>): Categoria {
  return mapRowNumbers(row as unknown as Categoria, [
    'monto_presupuestado',
    'monto_gastado_real',
  ])
}

export async function fetchMesPorFecha(mesAño: string): Promise<Mes | null> {
  const { data, error } = await requireSupabase()
    .from('meses')
    .select('*')
    .eq('mes_año', mesAño)
    .maybeSingle()

  throwIfSupabaseError(error)
  return data ? mapMes(data) : null
}

export async function fetchMesesCerrados(): Promise<Mes[]> {
  const hoy = new Date()
  const inicioMes = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-01`

  const { data, error } = await requireSupabase()
    .from('meses')
    .select('*')
    .lt('mes_año', inicioMes)
    .order('mes_año', { ascending: false })

  throwIfSupabaseError(error)
  return (data ?? []).map(mapMes)
}

export async function crearMes(input: {
  mes_año: string
  ingreso_estimado: number
  meta_preahorro_porcentaje: number
}): Promise<Mes> {
  const { data, error } = await requireSupabase()
    .from('meses')
    .insert(input)
    .select()
    .single()

  throwIfSupabaseError(error)
  return mapMes(data)
}

export async function actualizarMes(
  id: string,
  patch: Partial<Pick<Mes, 'ingreso_estimado' | 'meta_preahorro_porcentaje'>>
): Promise<Mes> {
  const { data, error } = await requireSupabase()
    .from('meses')
    .update(patch)
    .eq('id', id)
    .select()
    .single()

  throwIfSupabaseError(error)
  return mapMes(data)
}

export async function fetchCategoriasPorMes(mesId: string): Promise<Categoria[]> {
  const { data, error } = await requireSupabase()
    .from('categorias')
    .select('*')
    .eq('mes_id', mesId)
    .order('nombre')

  throwIfSupabaseError(error)
  return (data ?? []).map(mapCategoria)
}

export async function crearCategoria(input: {
  mes_id: string
  nombre: string
  tipo_gasto: TipoGasto
  monto_presupuestado: number
  monto_gastado_real?: number
}): Promise<Categoria> {
  const { data, error } = await requireSupabase()
    .from('categorias')
    .insert({
      monto_gastado_real: 0,
      ...input,
    })
    .select()
    .single()

  throwIfSupabaseError(error)
  return mapCategoria(data)
}

export async function actualizarCategoria(
  id: string,
  patch: Partial<
    Pick<Categoria, 'nombre' | 'monto_presupuestado' | 'monto_gastado_real'>
  >
): Promise<Categoria> {
  const { data, error } = await requireSupabase()
    .from('categorias')
    .update(patch)
    .eq('id', id)
    .select()
    .single()

  throwIfSupabaseError(error)
  return mapCategoria(data)
}

/**
 * Regla Día 1: clona categorías del mes anterior.
 * Los fijos_automatico se marcan como gastados (= presupuesto).
 */
export async function abrirNuevoMesDia1(input: {
  mes_año: string
  ingreso_estimado: number
  meta_preahorro_porcentaje: number
}): Promise<{ mes: Mes; categorias: Categoria[] }> {
  const existente = await fetchMesPorFecha(input.mes_año)
  if (existente) {
    const cats = await fetchCategoriasPorMes(existente.id)
    return { mes: existente, categorias: cats }
  }

  const mes = await crearMes(input)
  const mesPrev = mesAnteriorISO(input.mes_año)
  const mesAnterior = await fetchMesPorFecha(mesPrev)
  let categorias: Categoria[] = []

  if (mesAnterior) {
    const catsAnterior = await fetchCategoriasPorMes(mesAnterior.id)
    const inserts = catsAnterior.map((c) => ({
      mes_id: mes.id,
      nombre: c.nombre,
      tipo_gasto: c.tipo_gasto,
      monto_presupuestado: c.monto_presupuestado,
      monto_gastado_real:
        c.tipo_gasto === 'fijo_automatico'
          ? c.monto_presupuestado
          : c.tipo_gasto === 'suministro_promedio'
            ? c.monto_presupuestado
            : 0,
    }))

    if (inserts.length > 0) {
      const { data, error } = await requireSupabase()
        .from('categorias')
        .insert(inserts)
        .select()

      throwIfSupabaseError(error)
      categorias = (data ?? []).map(mapCategoria)
    }
  }

  return { mes, categorias }
}
