import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react'
import { calcularDineroDisponible } from '../utils/calculations'
import { useMesActual } from '../hooks/useMesActual'
import { useHuchas } from '../hooks/useHuchas'
import { useHistorico } from '../hooks/useHistorico'
import {
  registrarAjusteFactura,
  registrarGastoHormiga,
} from '../services/transaccionService'

type MesActualReturn = ReturnType<typeof useMesActual>

interface AppDataContextValue extends MesActualReturn {
  huchas: ReturnType<typeof useHuchas>
  historico: ReturnType<typeof useHistorico>
  registrarGasto: typeof registrarGastoHormiga
  registrarAjuste: typeof registrarAjusteFactura
}

const AppDataContext = createContext<AppDataContextValue | null>(null)

export function AppDataProvider({ children }: { children: ReactNode }) {
  const mesActual = useMesActual(calcularDineroDisponible)
  const huchas = useHuchas()
  const historico = useHistorico()

  const value = useMemo<AppDataContextValue>(
    () => ({
      ...mesActual,
      huchas,
      historico,
      registrarGasto: registrarGastoHormiga,
      registrarAjuste: registrarAjusteFactura,
    }),
    [mesActual, huchas, historico]
  )

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  )
}

export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) {
    throw new Error('useAppData debe usarse dentro de AppDataProvider')
  }
  return ctx
}
