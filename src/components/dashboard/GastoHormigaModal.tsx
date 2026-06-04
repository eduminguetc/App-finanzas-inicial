import { useState } from 'react'
import type { Categoria } from '../../types/database'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

interface GastoHormigaModalProps {
  open: boolean
  onClose: () => void
  categorias: Categoria[]
  onSubmit: (data: {
    categoria_id: string
    titulo: string
    monto: number
  }) => Promise<void>
}

export function GastoHormigaModal({
  open,
  onClose,
  categorias,
  onSubmit,
}: GastoHormigaModalProps) {
  const [titulo, setTitulo] = useState('')
  const [monto, setMonto] = useState('')
  const [categoriaId, setCategoriaId] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const value = parseFloat(monto.replace(',', '.'))
    if (!categoriaId || !titulo.trim() || Number.isNaN(value) || value <= 0) {
      return
    }
    setSaving(true)
    try {
      await onSubmit({
        categoria_id: categoriaId,
        titulo: titulo.trim(),
        monto: value,
      })
      setTitulo('')
      setMonto('')
      setCategoriaId('')
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Gasto rápido">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Monto (€)</span>
          <input
            type="text"
            inputMode="decimal"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            placeholder="0,00"
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-lg font-semibold focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            autoFocus
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Título</span>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej. Café, farmacia..."
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Categoría</span>
          <select
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          >
            <option value="">Selecciona...</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </label>
        <Button type="submit" fullWidth disabled={saving}>
          {saving ? 'Guardando...' : 'Registrar gasto'}
        </Button>
      </form>
    </Modal>
  )
}
