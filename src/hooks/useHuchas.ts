import { useCallback, useEffect, useState } from 'react'
import type { HuchaProyecto } from '../types/database'
import {
  actualizarHucha,
  crearHucha,
  fetchHuchas,
} from '../services/huchaService'

export function useHuchas() {
  const [huchas, setHuchas] = useState<HuchaProyecto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setHuchas(await fetchHuchas())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar huchas')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const addHucha = async (nombre: string, monto_objetivo: number) => {
    const h = await crearHucha({ nombre, monto_objetivo })
    setHuchas((prev) => [...prev, h])
  }

  const aportar = async (id: string, cantidad: number) => {
    const h = huchas.find((x) => x.id === id)
    if (!h) return
    const actualizado = await actualizarHucha(id, {
      monto_acumulado: h.monto_acumulado + cantidad,
    })
    setHuchas((prev) => prev.map((x) => (x.id === id ? actualizado : x)))
  }

  return { huchas, loading, error, refetch: load, addHucha, aportar }
}
