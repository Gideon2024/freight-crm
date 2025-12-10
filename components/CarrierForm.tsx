'use client'

import { useState, useEffect } from 'react'
import { Carrier } from '@prisma/client'

interface CarrierFormProps {
  carrier: Carrier | null
  onClose: () => void
  onSuccess: () => void
}

export default function CarrierForm({
  carrier,
  onClose,
  onSuccess,
}: CarrierFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    mcNumber: '',
    notes: '',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (carrier) {
      setFormData({
        name: carrier.name,
        mcNumber: carrier.mcNumber,
        notes: carrier.notes || '',
      })
    }
  }, [carrier])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = carrier
        ? `/api/carriers/${carrier.id}`
        : '/api/carriers'
      const method = carrier ? 'PUT' : 'POST'

      const payload = {
        name: formData.name.trim(),
        mcNumber: formData.mcNumber.trim(),
        notes: formData.notes.trim() || null,
      }

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const errorMsg = errorData.details || errorData.error || `Failed to save carrier: ${response.statusText}`
        throw new Error(errorMsg)
      }

      // Reset form if creating new carrier
      if (!carrier) {
        setFormData({
          name: '',
          mcNumber: '',
          notes: '',
        })
      }

      onSuccess()
      onClose()
    } catch (error) {
      console.error('Error saving carrier:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to save carrier. Please try again.'
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          {carrier ? 'Edit Carrier' : 'Add New Carrier'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                MC Number *
              </label>
              <input
                type="text"
                required
                value={formData.mcNumber}
                onChange={(e) =>
                  setFormData({ ...formData, mcNumber: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : carrier ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

