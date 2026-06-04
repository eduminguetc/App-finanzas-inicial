import { useAppData } from '../context/AppDataContext'
import { CategoriaEditor } from '../components/planificacion/CategoriaEditor'
import { MesConfigForm } from '../components/planificacion/MesConfigForm'
import { Card } from '../components/ui/Card'

export function PlanificacionView() {
  const {
    mes,
    categorias,
    loading,
    error,
    guardarMes,
    abrirMes,
    upsertCategoria,
  } = useAppData()

  if (loading) {
    return <p className="text-center text-slate-500">Cargando...</p>
  }

  if (error) {
    return (
      <Card>
        <p className="text-rose-600">{error}</p>
      </Card>
    )
  }

  return (
    <div className="space-y-2">
      <MesConfigForm
        mes={mes}
        onGuardar={guardarMes}
        onAbrirMes={abrirMes}
      />
      <CategoriaEditor
        titulo="Costes fijos automáticos"
        tipo="fijo_automatico"
        categorias={categorias}
        onSave={upsertCategoria}
      />
      <CategoriaEditor
        titulo="Suministros (promedio mensual)"
        tipo="suministro_promedio"
        categorias={categorias}
        onSave={upsertCategoria}
      />
      <CategoriaEditor
        titulo="Gasto variable diario"
        tipo="variable_diario"
        categorias={categorias}
        onSave={upsertCategoria}
      />
    </div>
  )
}
