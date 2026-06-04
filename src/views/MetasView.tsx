import { useState } from 'react'
import { useAppData } from '../context/AppDataContext'
import { HistoricoChart } from '../components/metas/HistoricoChart'
import { HuchaCard } from '../components/metas/HuchaCard'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export function MetasView() {
  const { huchas, historico } = useAppData()
  const [nombre, setNombre] = useState('')
  const [objetivo, setObjetivo] = useState('')

  const crearHucha = async () => {
    const m = parseFloat(objetivo.replace(',', '.'))
    if (!nombre.trim() || Number.isNaN(m) || m <= 0) return
    await huchas.addHucha(nombre.trim(), m)
    setNombre('')
    setObjetivo('')
  }

  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Huchas de proyectos
        </h2>
        {huchas.loading ? (
          <p className="text-sm text-slate-500">Cargando huchas...</p>
        ) : (
          <div className="space-y-3">
            {huchas.huchas.map((h) => (
              <HuchaCard
                key={h.id}
                hucha={h}
                onAportar={(id, cantidad) => void huchas.aportar(id, cantidad)}
              />
            ))}
          </div>
        )}
        <Card className="mt-4">
          <p className="mb-2 text-sm font-medium text-slate-700">Nueva hucha</p>
          <div className="space-y-2">
            <input
              type="text"
              placeholder="Ej. Viaje Japón"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              type="text"
              inputMode="decimal"
              placeholder="Objetivo (€)"
              value={objetivo}
              onChange={(e) => setObjetivo(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <Button fullWidth variant="secondary" onClick={() => void crearHucha()}>
              Crear hucha
            </Button>
          </div>
        </Card>
      </section>

      <section>
        {historico.loading ? (
          <p className="text-sm text-slate-500">Cargando histórico...</p>
        ) : historico.error ? (
          <Card>
            <p className="text-sm text-rose-600">{historico.error}</p>
          </Card>
        ) : (
          <HistoricoChart
            resumenes={historico.resumenes}
            tasaAnual={historico.tasaAnual}
          />
        )}
      </section>
    </div>
  )
}
