'use client'

import { useState, useEffect } from 'react'
import { Contact } from '@prisma/client'

interface ContactListProps {
  carrierId: string | null
  onAddContact: () => void
  onEditContact: (contact: Contact) => void
}

interface ContactWithCarrier extends Contact {
  carrier: {
    name: string
    mcNumber: string
  }
}

export default function ContactList({
  carrierId,
  onAddContact,
  onEditContact,
}: ContactListProps) {
  const [contacts, setContacts] = useState<ContactWithCarrier[]>([])
  const [filteredContacts, setFilteredContacts] = useState<ContactWithCarrier[]>([])
  const [regions, setRegions] = useState<string[]>([])
  const [selectedRegion, setSelectedRegion] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (carrierId) {
      fetchContacts()
      fetchRegions()
    } else {
      setContacts([])
      setFilteredContacts([])
    }
  }, [carrierId])

  useEffect(() => {
    filterContacts()
  }, [contacts, selectedRegion, searchTerm])

  const fetchContacts = async () => {
    if (!carrierId) return
    setLoading(true)
    try {
      const response = await fetch(`/api/contacts?carrierId=${carrierId}`)
      const data = await response.json()
      setContacts(data)
    } catch (error) {
      console.error('Failed to fetch contacts:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchRegions = async () => {
    try {
      const response = await fetch('/api/contacts/regions')
      const data = await response.json()
      setRegions(data)
    } catch (error) {
      console.error('Failed to fetch regions:', error)
    }
  }

  const filterContacts = () => {
    let filtered = [...contacts]

    if (selectedRegion) {
      filtered = filtered.filter((contact) => contact.region === selectedRegion)
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (contact) =>
          contact.name.toLowerCase().includes(term) ||
          contact.email.toLowerCase().includes(term) ||
          contact.phone.includes(term)
      )
    }

    setFilteredContacts(filtered)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contact?')) {
      return
    }

    try {
      await fetch(`/api/contacts/${id}`, { method: 'DELETE' })
      fetchContacts()
    } catch (error) {
      console.error('Failed to delete contact:', error)
      alert('Failed to delete contact')
    }
  }

  if (!carrierId) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-lg">
          Select a carrier from the sidebar to view contacts
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <p className="text-gray-600">Loading contacts...</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <div className="p-6 border-b border-gray-300 bg-white">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Contacts</h2>
          <button
            onClick={onAddContact}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            + Add Contact
          </button>
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Regions</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        {filteredContacts.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            {contacts.length === 0
              ? 'No contacts found. Add one to get started.'
              : 'No contacts match your filters.'}
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-800">
                      {contact.name}
                    </h3>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Email:</span> {contact.email}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Phone:</span> {contact.phone}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Region:</span>{' '}
                        <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                          {contact.region}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => onEditContact(contact)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(contact.id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


