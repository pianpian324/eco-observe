'use client'

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: undefined })._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const AREA_COORDS: Record<string, [number, number]> = {
  yanchi: [34.88, 111.2],
  street: [34.85, 111.15],
  zhongtiao: [34.95, 111.3],
}

const AREA_LABELS: Record<string, string> = {
  yanchi: '盐池',
  street: '街道',
  zhongtiao: '中条山',
}

const createColoredIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-icon',
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

const animalIcon = createColoredIcon('#22c55e')
const plantIcon = createColoredIcon('#10b981')
const eventIcon = createColoredIcon('#3b82f6')

interface MapViewProps {
  observations: Array<{
    id: string
    latitude?: number
    longitude?: number
    type: 'animal' | 'plant' | 'event'
    species_name: string
    location_area: string
    description?: string
  }>
  onMarkerClick?: (id: string) => void
}

export default function MapView({ observations, onMarkerClick }: MapViewProps) {
  const center: [number, number] = [34.88, 111.2]

  const getIcon = (type: string) => {
    switch (type) {
      case 'animal':
        return animalIcon
      case 'plant':
        return plantIcon
      case 'event':
        return eventIcon
      default:
        return animalIcon
    }
  }

  return (
    <MapContainer
      center={center}
      zoom={11}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap'
      />
      {observations.map((obs) => {
        let lat: number
        let lng: number
        let precision: '精确' | '大致' = '大致'

        if (obs.latitude && obs.longitude) {
          lat = obs.latitude
          lng = obs.longitude
          precision = '精确'
        } else if (obs.location_area && AREA_COORDS[obs.location_area]) {
          const [al, aln] = AREA_COORDS[obs.location_area]
          lat = al
          lng = aln
        } else {
          const [al, aln] = center
          lat = al
          lng = aln
        }

        const locLabel = obs.location_area
          ? AREA_LABELS[obs.location_area] || obs.location_area
          : '未知位置'

        return (
          <Marker
            key={obs.id}
            position={[lat, lng]}
            icon={getIcon(obs.type)}
            eventHandlers={{ click: () => onMarkerClick?.(obs.id) }}
          >
            <Popup>
              <div className="text-sm min-w-0">
                <p className="font-bold">{obs.species_name}</p>
                <p className="text-gray-500 text-xs">
                  {locLabel} ({precision})
                </p>
              </div>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
