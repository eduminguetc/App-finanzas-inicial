import { useState } from 'react'
import type { Categoria, TipoGasto } from '../../types/database'
import { formatEuro } from '../../utils/calculations'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

interface CategoriaEditorProps {
  titulo: string
  tipo: TipoGasto
  categorias: Categoria[]
  onSave: (input: {
    id?: string
    nombre: string
    tipo_gasto: TipoGasto
    monto_presupuestado: number
  }) => Promise<void>
}

export function CategoriaEditor({
  titulo,
  tipo,
  categorias,
  onSave,
}: CategoriaEditorProps) {
  const [nombre, setNombre] = useState('')
  const [monto, setMonto] = useState('')
  const [editId, setEditId] = useState<string | null>(null)

  const lista = categorias.filter((c) => c.tipo_gasto === tipo)

  const handleAdd = async () => {
    const value = parseFloat(monto.replace(',', '.'))
    if (!nombre.trim() || Number.isNaN(value)) return
    await onSave({
      id: editId ?? undefined,
      nombre: nombre.trim(),
      tipo_gasto: tipo,
      monto_presupuestado: value,
    })
    setNombre('')
    setMonto('')
    setEditId(null)
  }

  const startEdit = (c: Categoria) => {
    setEditId(c.id)
    setNombre(c.nombre)
    setMonto(String(c.monto_presupuestado))
  }

  return (
    <Card className="mt-4">
      <h3 className="font-semibold text-slate-900">{titulo}</h3>
      <ul className="mt-3 divide-y divide-slate-100">
        {lista.length === 0 && (
          <li className="py-2 text-sm text-slate-500">Sin categorías aún</li>
        )}
        {lista.map((c) => (
          <li
            key={c.id}
            className="flex items-center justify-between py-3 text-sm"
          >
            <div>
              <p className="font-medium text-slate-800">{c.nombre}</p>
              <p className="text-slate-500">
                Presup.: {formatEuro(c.monto_presupuestado)}
                {tipo !== 'variable_diario' && (
                  <> · Real: {formatEuro(c.monto_gastado_real)}</>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => startEdit(c)}
              className="text-brand-600 text-sm font-medium"
            >
              Editar
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
        <input
          type="text"
          inputMode="decimal"
          placeholder="Monto base (€)"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
        <Button fullWidth variant="secondary" onClick={() => void handleAdd()}>
          {editId ? 'Actualizar' : 'Añadir'}
        </Button>
      </div>
    </Card>
  )
}
