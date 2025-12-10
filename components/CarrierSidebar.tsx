'use client'

import { useState, useEffect } from 'react'
import { Carrier } from '@prisma/client'

interface CarrierSidebarProps {
  selectedCarrierId: string | null
  onSelectCarrier: (carrierId: string | null) => void
  onAddCarrier: () => void
  onEditCarrier: (carrier: Carrier) => void
  refreshKey?: number
}

export default function CarrierSidebar({
  selectedCarrierId,
  onSelectCarrier,
  onAddCarrier,
  onEditCarrier,
  refreshKey,
}: CarrierSidebarProps) {
  const [carriers, setCarriers] = useState<Carrier[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCarriers()
  }, [refreshKey])

  const fetchCarriers = async () => {
    try {
      const response = await fetch('/api/carriers')
      if (!response.ok) {
        throw new Error('Failed to fetch carriers')
      }
      const data = await response.json()
      // Ensure data is always an array
      setCarriers(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch carriers:', error)
      setCarriers([]) // Set to empty array on error
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!confirm('Are you sure you want to delete this carrier?')) {
      return
    }

    try {
      await fetch(`/api/carriers/${id}`, { method: 'DELETE' })
      setCarriers(carriers.filter((c) => c.id !== id))
      if (selectedCarrierId === id) {
        onSelectCarrier(null)
      }
    } catch (error) {
      console.error('Failed to delete carrier:', error)
      alert('Failed to delete carrier')
    }
  }

  if (loading) {
    return (
      <div className="w-64 bg-gray-100 p-4">
        <p className="text-gray-600">Loading carriers...</p>
      </div>
    )
  }

  return (
    <div className="w-64 bg-gray-100 border-r border-gray-300 flex flex-col h-screen">
      <div className="p-4 border-b border-gray-300">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Carriers</h2>
        <button
          onClick={onAddCarrier}
          className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          + Add Carrier
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {!Array.isArray(carriers) || carriers.length === 0 ? (
          <div className="p-4 text-gray-500 text-center">
            No carriers yet. Add one to get started.
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {carriers.map((carrier) => (
              <li
                key={carrier.id}
                className={`p-4 hover:bg-gray-200 transition-colors ${
                  selectedCarrierId === carrier.id ? 'bg-blue-100' : ''
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1" onClick={() => onSelectCarrier(carrier.id)}>
                    <h3 className="font-semibold text-gray-800">
                      {carrier.name}
                    </h3>
                    <p className="text-sm text-gray-600">MC: {carrier.mcNumber}</p>
                    {carrier.notes && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {carrier.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 ml-2 items-center shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                        onEditCarrier(carrier)
                      }}
                      className="bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded hover:bg-blue-600 transition-colors shadow-sm"
                      title="Edit carrier"
                      type="button"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                        handleDelete(carrier.id, e)
                      }}
                      className="bg-red-500 text-white text-lg font-bold w-7 h-7 rounded hover:bg-red-600 transition-colors flex items-center justify-center"
                      title="Delete carrier"
                      type="button"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

