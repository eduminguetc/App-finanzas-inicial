import { useCallback, useEffect, useState } from 'react'
import type { MesResumenHistorico } from '../types/database'
import {
  fetchResumenHistorico,
  tasaAhorroAnual,
} from '../services/historicoService'

export function useHistorico() {
  const [resumenes, setResumenes] = useState<MesResumenHistorico[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setResumenes(await fetchResumenHistorico())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar histórico')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return {
    resumenes,
    tasaAnual: tasaAhorroAnual(resumenes),
    loading,
    error,
    refetch: load,
  }
}
