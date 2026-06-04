import { requireSupabase } from '../lib/supabase'
import { throwIfSupabaseError } from '../lib/supabaseErrors'
import type { Categoria, Transaccion } from '../types/database'
import { mapRowNumbers, toNumber } from '../utils/calculations'
import { actualizarCategoria } from './mesService'

function mapTransaccion(row: Record<string, unknown>): Transaccion {
  return mapRowNumbers(row as unknown as Transaccion, ['monto'])
}

export async function registrarGastoHormiga(input: {
  categoria_id: string
  titulo: string
  monto: number
  fecha?: string
}): Promise<{ transaccion: Transaccion; categoria: Categoria }> {
  const supabase = requireSupabase()

  const { data: tx, error: txError } = await supabase
    .from('transacciones')
    .insert({
      categoria_id: input.categoria_id,
      titulo: input.titulo,
      monto: input.monto,
      fecha: input.fecha ?? new Date().toISOString(),
      es_ajuste_factura: false,
    })
    .select()
    .single()

  throwIfSupabaseError(txError)

  const { data: cat, error: catError } = await supabase
    .from('categorias')
    .select('*')
    .eq('id', input.categoria_id)
    .single()

  throwIfSupabaseError(catError)

  const nuevoReal =
    toNumber(cat.monto_gastado_real) + toNumber(input.monto)
  const categoria = await actualizarCategoria(input.categoria_id, {
    monto_gastado_real: nuevoReal,
  })

  return { transaccion: mapTransaccion(tx), categoria }
}

/** Ajuste de factura: suma al real del mes en categorías suministro_promedio */
export async function registrarAjusteFactura(input: {
  categoria_id: string
  titulo: string
  monto: number
}): Promise<{ transaccion: Transaccion; categoria: Categoria }> {
  const supabase = requireSupabase()

  const { data: tx, error: txError } = await supabase
    .from('transacciones')
    .insert({
      categoria_id: input.categoria_id,
      titulo: input.titulo || 'Ajuste de factura',
      monto: input.monto,
      es_ajuste_factura: true,
    })
    .select()
    .single()

  throwIfSupabaseError(txError)

  const { data: cat, error: catError } = await supabase
    .from('categorias')
    .select('*')
    .eq('id', input.categoria_id)
    .single()

  throwIfSupabaseError(catError)

  const nuevoReal =
    toNumber(cat.monto_gastado_real) + toNumber(input.monto)
  const categoria = await actualizarCategoria(input.categoria_id, {
    monto_gastado_real: nuevoReal,
  })

  return { transaccion: mapTransaccion(tx), categoria }
}
