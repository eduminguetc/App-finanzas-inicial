import { useState } from 'react'
import type { Categoria } from '../../types/database'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

interface AjusteServicioModalProps {
  open: boolean
  onClose: () => void
  suministros: Categoria[]
  onSubmit: (data: {
    categoria_id: string
    titulo: string
    monto: number
  }) => Promise<void>
}

export function AjusteServicioModal({
  open,
  onClose,
  suministros,
  onSubmit,
}: AjusteServicioModalProps) {
  const [categoriaId, setCategoriaId] = useState('')
  const [monto, setMonto] = useState('')
  const [titulo, setTitulo] = useState('Ajuste de factura')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const value = parseFloat(monto.replace(',', '.'))
    if (!categoriaId || Number.isNaN(value) || value <= 0) return
    setSaving(true)
    try {
      await onSubmit({
        categoria_id: categoriaId,
        titulo,
        monto: value,
      })
      setMonto('')
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Ajuste de servicio">
      <p className="mb-4 text-sm text-slate-600">
        Si la factura supera la media del mes, añade el importe extra aquí. Se
        sumará al gasto real de ese suministro.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Suministro</span>
          <select
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
          >
            <option value="">Selecciona...</option>
            {suministros.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">
            Importe extra (€)
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Nota</span>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
          />
        </label>
        <Button type="submit" fullWidth disabled={saving}>
          {saving ? 'Aplicando...' : 'Aplicar ajuste'}
        </Button>
      </form>
    </Modal>
  )
}
