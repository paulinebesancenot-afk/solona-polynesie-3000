import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet'
import type { Map as LeafletMap } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { islands } from '../data/islands'
import type { Island } from '../types/island'

const ARCHIPELAGO_COLOR: Record<Island['archipelago'], string> = {
  Society:   '#2dd4bf', // turquoise
  Tuamotu:   '#fb923c', // orange-coral
  Marquesas: '#f472b6', // pink
  Austral:   '#a78bfa', // violet
  Gambier:   '#facc15', // amber
}

interface FlyControllerProps {
  highlightedIslandId: string | null
}

function FlyController({ highlightedIslandId }: FlyControllerProps) {
  const map = useMap()

  useEffect(() => {
    if (!highlightedIslandId) return
    const island = islands.find(i => i.id === highlightedIslandId)
    if (!island) return
    map.flyTo([island.coordinates.lat, island.coordinates.lng], 9, {
      duration: 1.6,
      easeLinearity: 0.25,
    })
  }, [highlightedIslandId, map])

  return null
}

interface PolynesiaMapProps {
  highlightedIslandId: string | null
}

export default function PolynesiaMap({ highlightedIslandId }: PolynesiaMapProps) {
  const mapRef = useRef<LeafletMap | null>(null)

  return (
    <div
      className="w-full"
      style={{
        height: '70vh',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 0 0 1px rgba(255,107,107,0.3), 0 0 40px rgba(255,107,107,0.15), 0 0 80px rgba(45,212,191,0.08)',
      }}
    >
      <MapContainer
        center={[-17.5, -149.5]}
        zoom={5}
        scrollWheelZoom={false}
        style={{ width: '100%', height: '100%' }}
        ref={mapRef}
        zoomControl={true}
      >
        <TileLayer
          url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>, Maxar, Earthstar Geographics'
          maxZoom={19}
        />

        {islands.map(island => {
          const isHighlighted = island.id === highlightedIslandId
          const color = ARCHIPELAGO_COLOR[island.archipelago]

          return (
            <CircleMarker
              key={island.id}
              center={[island.coordinates.lat, island.coordinates.lng]}
              radius={isHighlighted ? 14 : 7}
              pathOptions={{
                fillColor: color,
                fillOpacity: isHighlighted ? 0.95 : 0.75,
                color: isHighlighted ? '#ffffff' : color,
                weight: isHighlighted ? 2.5 : 1,
              }}
            >
              <Tooltip
                direction="top"
                offset={[0, -8]}
                opacity={1}
                permanent={false}
              >
                <span
                  style={{
                    fontFamily: 'system-ui, sans-serif',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: color,
                    background: '#0a1628',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    border: `1px solid ${color}44`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {island.name}
                </span>
              </Tooltip>
            </CircleMarker>
          )
        })}

        <FlyController highlightedIslandId={highlightedIslandId} />
      </MapContainer>
    </div>
  )
}
