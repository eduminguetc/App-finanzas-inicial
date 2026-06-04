import { useCallback, useEffect, useState } from 'react'
import type { Categoria, Mes } from '../types/database'
import { mesActualISO } from '../utils/calculations'
import {
  abrirNuevoMesDia1,
  actualizarMes,
  crearCategoria,
  actualizarCategoria,
  fetchCategoriasPorMes,
  fetchMesPorFecha,
} from '../services/mesService'
import type { TipoGasto } from '../types/database'
import { getErrorMessage } from '../lib/supabaseErrors'

interface UseMesActualState {
  mes: Mes | null
  categorias: Categoria[]
  loading: boolean
  error: string | null
  dineroDisponible: number
  refetch: () => Promise<void>
  abrirMes: (input: {
    ingreso_estimado: number
    meta_preahorro_porcentaje: number
  }) => Promise<void>
  guardarMes: (patch: {
    ingreso_estimado?: number
    meta_preahorro_porcentaje?: number
  }) => Promise<void>
  upsertCategoria: (input: {
    id?: string
    nombre: string
    tipo_gasto: TipoGasto
    monto_presupuestado: number
  }) => Promise<void>
  setCategoriasLocal: (cats: Categoria[]) => void
}

export function useMesActual(
  calcularDinero: (mes: Mes, cats: Categoria[]) => number
): UseMesActualState {
  const [mes, setMes] = useState<Mes | null>(null)
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const fecha = mesActualISO()
      let m = await fetchMesPorFecha(fecha)
      if (!m) {
        const opened = await abrirNuevoMesDia1({
          mes_año: fecha,
          ingreso_estimado: 0,
          meta_preahorro_porcentaje: 10,
        })
        m = opened.mes
        setCategorias(opened.categorias)
      } else {
        const cats = await fetchCategoriasPorMes(m.id)
        setCategorias(cats)
      }
      setMes(m)
    } catch (e) {
      setError(getErrorMessage(e, 'Error al cargar el mes'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const abrirMes = async (input: {
    ingreso_estimado: number
    meta_preahorro_porcentaje: number
  }) => {
    const fecha = mesActualISO()
    const { mes: nuevo, categorias: cats } = await abrirNuevoMesDia1({
      mes_año: fecha,
      ...input,
    })
    setMes(nuevo)
    setCategorias(cats)
  }

  const guardarMes = async (patch: {
    ingreso_estimado?: number
    meta_preahorro_porcentaje?: number
  }) => {
    if (!mes) return
    const actualizado = await actualizarMes(mes.id, patch)
    setMes(actualizado)
  }

  const upsertCategoria = async (input: {
    id?: string
    nombre: string
    tipo_gasto: TipoGasto
    monto_presupuestado: number
  }) => {
    if (!mes) return
    if (input.id) {
      const cat = await actualizarCategoria(input.id, {
        nombre: input.nombre,
        monto_presupuestado: input.monto_presupuestado,
      })
      setCategorias((prev) =>
        prev.map((c) => (c.id === cat.id ? cat : c))
      )
    } else {
      const cat = await crearCategoria({
        mes_id: mes.id,
        nombre: input.nombre,
        tipo_gasto: input.tipo_gasto,
        monto_presupuestado: input.monto_presupuestado,
        monto_gastado_real:
          input.tipo_gasto === 'fijo_automatico' ||
          input.tipo_gasto === 'suministro_promedio'
            ? input.monto_presupuestado
            : 0,
      })
      setCategorias((prev) => [...prev, cat])
    }
  }

  const dineroDisponible =
    mes && categorias.length >= 0
      ? calcularDinero(mes, categorias)
      : 0

  return {
    mes,
    categorias,
    loading,
    error,
    dineroDisponible,
    refetch: load,
    abrirMes,
    guardarMes,
    upsertCategoria,
    setCategoriasLocal: setCategorias,
  }
}
