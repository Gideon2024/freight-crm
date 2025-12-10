'use client'

import { useState } from 'react'
import CarrierSidebar from '@/components/CarrierSidebar'
import ContactList from '@/components/ContactList'
import CarrierForm from '@/components/CarrierForm'
import ContactForm from '@/components/ContactForm'
import { Carrier, Contact } from '@prisma/client'

export default function Home() {
  const [selectedCarrierId, setSelectedCarrierId] = useState<string | null>(
    null
  )
  const [showCarrierForm, setShowCarrierForm] = useState(false)
  const [showContactForm, setShowContactForm] = useState(false)
  const [editingCarrier, setEditingCarrier] = useState<Carrier | null>(null)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleAddCarrier = () => {
    setEditingCarrier(null)
    setShowCarrierForm(true)
  }

  const handleEditCarrier = (carrier: Carrier) => {
    setEditingCarrier(carrier)
    setShowCarrierForm(true)
  }

  const handleAddContact = () => {
    setEditingContact(null)
    setShowContactForm(true)
  }

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact)
    setShowContactForm(true)
  }

  const handleFormSuccess = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <CarrierSidebar
        key={refreshKey}
        selectedCarrierId={selectedCarrierId}
        onSelectCarrier={setSelectedCarrierId}
        onAddCarrier={handleAddCarrier}
        onEditCarrier={handleEditCarrier}
        refreshKey={refreshKey}
      />
      <ContactList
        key={`${refreshKey}-${selectedCarrierId}`}
        carrierId={selectedCarrierId}
        onAddContact={handleAddContact}
        onEditContact={handleEditContact}
      />
      {showCarrierForm && (
        <CarrierForm
          carrier={editingCarrier}
          onClose={() => {
            setShowCarrierForm(false)
            setEditingCarrier(null)
          }}
          onSuccess={handleFormSuccess}
        />
      )}
      {showContactForm && (
        <ContactForm
          contact={editingContact}
          carrierId={selectedCarrierId}
          onClose={() => {
            setShowContactForm(false)
            setEditingContact(null)
          }}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  )
}


