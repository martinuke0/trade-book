'use client'

import { useState } from 'react'
import { Search, MapPin, Wrench } from 'lucide-react'
import { providers } from '@/lib/data'
import ProviderCard from '@/components/ProviderCard'
import BookingModal from '@/components/BookingModal'

export default function Home() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('Michigan')
  const [selected, setSelected] = useState<any>(null)

  const filtered = providers.filter(p => 
    p.location.toLowerCase().includes(location.toLowerCase()) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.trade.toLowerCase().includes(search.toLowerCase()) || p.skills.some(s => s.toLowerCase().includes(search.toLowerCase())))
  )

  return (
    <div className="min-h-screen">
      <header className="bg-orange-600 text-white py-6">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Wrench className="w-6 h-6" /> TradeBook
          </h1>
          <button className="bg-white text-orange-600 px-4 py-2 rounded-lg font-medium">Join as Pro</button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <section className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Skilled Trades When You Need Them</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Book licensed plumbers, HVAC techs, and electricians in markets where contractor supply lags demand.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="HVAC, plumbing, electrical..."
                className="w-full pl-10 pr-4 py-3 border rounded-lg"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <select
                className="pl-10 pr-8 py-3 border rounded-lg"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option>Michigan</option>
                <option>Arizona</option>
                <option>Pennsylvania</option>
                <option>Texas</option>
                <option>Nevada</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-semibold mb-6">{filtered.length} Pros Available</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(p => (
              <ProviderCard key={p.id} provider={p} onBook={() => setSelected(p)} />
            ))}
          </div>
        </section>
      </main>

      {selected && <BookingModal provider={selected} onClose={() => setSelected(null)} />}

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>© 2026 TradeBook. Filling the skilled trades gap, one job at a time.</p>
          <p className="text-sm mt-2">High opportunity: MI, AZ, PA, TX. Profit from job fees + lead fees.</p>
        </div>
      </footer>
    </div>
  )
}
