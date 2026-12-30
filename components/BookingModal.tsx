'use client'

import { useState } from 'react'
import { X, Calendar } from 'lucide-react'

export default function BookingModal({ provider, onClose }: { provider: any; onClose: () => void }) {
  const [date, setDate] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h3 className="text-2xl font-bold mb-2">Request Sent!</h3>
          <p className="text-gray-600 mb-6">{provider.name} will respond with a quote shortly.</p>
          <button onClick={onClose} className="bg-orange-600 text-white px-6 py-2 rounded-lg">Close</button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Request {provider.trade} Service</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 flex items-center gap-1">
              <Calendar className="w-4 h-4" /> Preferred date
            </label>
            <input type="date" required className="w-full border rounded-lg p-2" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Job description</label>
            <textarea
              required
              className="w-full border rounded-lg p-2"
              rows={4}
              placeholder="Describe the issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          
          <p className="text-sm text-gray-600">Platform fee: 10% of final job total. Pro gets paid directly after completion.</p>
          
          <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700">
            Send Request
          </button>
        </form>
      </div>
    </div>
  )
}
