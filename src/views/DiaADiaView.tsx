import { useState } from 'react'
import { useAppData } from '../context/AppDataContext'
import { AjusteServicioModal } from '../components/dashboard/AjusteServicioModal'
import { CategoriaVariableItem } from '../components/dashboard/CategoriaVariableItem'
import { DineroDisponibleCard } from '../components/dashboard/DineroDisponibleCard'
import { GastoHormigaModal } from '../components/dashboard/GastoHormigaModal'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { hintForSupabaseError } from '../lib/supabaseErrors'
import { etiquetaMes } from '../utils/calculations'

export function DiaADiaView() {
  const {
    mes,
    categorias,
    loading,
    error,
    dineroDisponible,
    registrarGasto,
    registrarAjuste,
    setCategoriasLocal,
    refetch,
  } = useAppData()

  const [gastoOpen, setGastoOpen] = useState(false)
  const [ajusteOpen, setAjusteOpen] = useState(false)

  const variables = categorias.filter((c) => c.tipo_gasto === 'variable_diario')
  const suministros = categorias.filter(
    (c) => c.tipo_gasto === 'suministro_promedio'
  )

  if (loading) {
    return <p className="text-center text-slate-500">Cargando mes actual...</p>
  }

  if (error) {
    const hint = hintForSupabaseError(error)
    return (
      <Card>
        <p className="font-medium text-rose-600">{error}</p>
        {hint && (
          <p className="mt-2 text-sm text-slate-600">{hint}</p>
        )}
        <p className="mt-3 text-xs text-slate-500">
          Si funciona en local pero no en Vercel, revisa las variables de entorno en
          el dashboard de Vercel y que el SQL de migración esté ejecutado en Supabase.
        </p>
        <Button className="mt-3" variant="secondary" onClick={() => void refetch()}>
          Reintentar
        </Button>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {mes && (
        <DineroDisponibleCard
          monto={dineroDisponible}
          etiquetaMes={etiquetaMes(mes.mes_año)}
        />
      )}

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Gasto variable</h2>
          <Button variant="ghost" onClick={() => setAjusteOpen(true)}>
            Ajuste servicio
          </Button>
        </div>
        {variables.length === 0 ? (
          <p className="text-sm text-slate-500">
            Configura categorías variables en Planificación → Día 1.
          </p>
        ) : (
          <ul className="space-y-5">
            {variables.map((c) => (
              <CategoriaVariableItem key={c.id} categoria={c} />
            ))}
          </ul>
        )}
      </Card>

      <button
        type="button"
        onClick={() => setGastoOpen(true)}
        className="fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-2xl text-white shadow-lg hover:bg-brand-700 active:scale-95 sm:right-[calc(50%-14rem+1rem)]"
        aria-label="Registrar gasto rápido"
      >
        +
      </button>

      <GastoHormigaModal
        open={gastoOpen}
        onClose={() => setGastoOpen(false)}
        categorias={variables}
        onSubmit={async (data) => {
          const { categoria } = await registrarGasto(data)
          setCategoriasLocal(
            categorias.map((c) => (c.id === categoria.id ? categoria : c))
          )
        }}
      />

      <AjusteServicioModal
        open={ajusteOpen}
        onClose={() => setAjusteOpen(false)}
        suministros={suministros}
        onSubmit={async (data) => {
          const { categoria } = await registrarAjuste(data)
          setCategoriasLocal(
            categorias.map((c) => (c.id === categoria.id ? categoria : c))
          )
        }}
      />
    </div>
  )
}
