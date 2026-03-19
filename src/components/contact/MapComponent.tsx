'use client'

import { useEffect, useRef } from 'react'
import { MAP_COORDS, BRAND, LINKS } from '@/lib/constants'

/**
 * Leaflet map rendered client-side only.
 * Shows Parted's location with a custom warm-toned popup.
 * Import this component via next/dynamic with ssr: false.
 */
export default function MapComponent() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef       = useRef<any>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return

    // Guard against double-init (Next.js hot reload)
    const container = containerRef.current as any
    if (container._leaflet_id) return

    if (mapRef.current) return

    // Dynamic import prevents SSR issues with Leaflet
    import('leaflet').then(L => {
      // Fix default icon paths (Next.js asset pipeline issue)
      // @ts-ignore
      delete L.Icon.Default.prototype._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      const map = L.map(containerRef.current!, {
        center:          [MAP_COORDS.lat, MAP_COORDS.lng],
        zoom:            MAP_COORDS.zoom,
        scrollWheelZoom: false,     // prevents accidental scroll-hijack
        zoomControl:     true,
      })

      // Warm, low-saturation tile layer (Stadia Alidade Smooth)
      L.tileLayer(
        'https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png',
        {
          maxZoom:     19,
          attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }
      ).addTo(map)

      // Custom gold pin icon using inline SVG
      const goldIcon = L.divIcon({
        className: '',
        html: `
          <div style="position:relative; width:32px; height:42px; display:flex; flex-direction:column; align-items:center;">
            <div style="
              width:32px; height:32px;
              background: #c9a96e;
              border: 2.5px solid #fff;
              border-radius: 50% 50% 50% 0;
              transform: rotate(-45deg);
              box-shadow: 0 4px 12px rgba(42,36,32,0.25);
            "></div>
            <div style="
              position:absolute; top:6px; left:6px;
              width:16px; height:16px;
              background:#fff;
              border-radius:50%;
            "></div>
          </div>`,
        iconSize:   [32, 42],
        iconAnchor: [16, 42],
        popupAnchor:[0, -44],
      })

      // Marker + popup
      const popup = L.popup({
        className:   'parted-popup',
        maxWidth:    220,
        closeButton: true,
        offset:      [0, -4],
      }).setContent(`
        <div style="font-family: 'Inter', system-ui, sans-serif; padding: 2px 0;">
          <p style="font-weight:700; font-size:14px; color:#2a2420; margin:0 0 4px;">Parted Hair Salon</p>
          <p style="font-size:12px; color:#8c7b69; margin:0 0 8px; line-height:1.4;">${BRAND.address}</p>
          <a href="${LINKS.mapsLink}" target="_blank" rel="noopener noreferrer"
             style="font-size:11px; font-weight:600; color:#c9a96e; text-decoration:none;">
            Open in Google Maps →
          </a>
        </div>
      `)

      L.marker([MAP_COORDS.lat, MAP_COORDS.lng], { icon: goldIcon })
        .addTo(map)
        .bindPopup(popup)
        .openPopup()

      mapRef.current = map
    })

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[380px] rounded-2xl overflow-hidden"
      style={{ zIndex: 0 }}
      aria-label={`Map showing Parted Salon at ${BRAND.address}`}
    />
  )
}
