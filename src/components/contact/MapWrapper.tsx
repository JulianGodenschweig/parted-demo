'use client'

// This client wrapper allows us to use next/dynamic with ssr:false
// inside the Server Component contact/page.tsx, and imports Leaflet CSS client-side.
import 'leaflet/dist/leaflet.css'
import dynamic from 'next/dynamic'

const MapInner = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[380px] rounded-2xl bg-ivory-200 flex items-center justify-center border border-ivory-300">
      <p className="text-stone-warm text-sm animate-pulse">Loading map…</p>
    </div>
  ),
})

export default function MapWrapper() {
  return <MapInner />
}
