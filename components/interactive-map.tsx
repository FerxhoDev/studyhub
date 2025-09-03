"use client"

import { useEffect, useRef } from "react"

interface StudySpace {
  id: string
  name: string
  address: string
  rating: number
  distance: string
  price: string
  amenities: string[]
  image: string
  available: boolean
  capacity: number
  type: "biblioteca" | "cafeteria" | "coworking" | "universidad"
  lat: number
  lng: number
}

interface InteractiveMapProps {
  spaces: StudySpace[]
  selectedSpace: StudySpace | null
  onSpaceSelect: (space: StudySpace) => void
}

export default function InteractiveMap({ spaces, selectedSpace, onSpaceSelect }: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])

  useEffect(() => {
    if (typeof window === "undefined") return

    // Cargar Leaflet dinámicamente
    const loadMap = async () => {
      const L = (await import("leaflet")).default

      // Configurar iconos de Leaflet
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      })

      if (mapRef.current && !mapInstanceRef.current) {
        // Crear el mapa centrado en Ciudad de Guatemala
        mapInstanceRef.current = L.map(mapRef.current).setView([14.6349, -90.5069], 13)

        // Agregar tiles de OpenStreetMap
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(mapInstanceRef.current)

        // Agregar marcadores para cada espacio
        spaces.forEach((space) => {
          const marker = L.marker([space.lat, space.lng]).addTo(mapInstanceRef.current)

          // Popup personalizado
          const popupContent = `
            <div class="p-2 min-w-[200px]">
              <h3 class="font-semibold text-sm mb-1">${space.name}</h3>
              <p class="text-xs text-gray-600 mb-2">${space.address}</p>
              <div class="flex items-center justify-between">
                <span class="text-xs font-medium">${space.price}</span>
                <span class="text-xs ${space.available ? "text-green-600" : "text-red-600"}">
                  ${space.available ? "Disponible" : "Ocupado"}
                </span>
              </div>
            </div>
          `

          marker.bindPopup(popupContent)
          marker.on("click", () => onSpaceSelect(space))
          markersRef.current.push(marker)
        })
      }
    }

    loadMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
        markersRef.current = []
      }
    }
  }, [spaces, onSpaceSelect])

  // Centrar mapa en espacio seleccionado
  useEffect(() => {
    if (selectedSpace && mapInstanceRef.current) {
      mapInstanceRef.current.setView([selectedSpace.lat, selectedSpace.lng], 15)
    }
  }, [selectedSpace])

  return (
    <>
      {/* CSS de Leaflet */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css"
        integrity="sha512-xodZBNTC5n17Xt2atTPuE1HxjVMSvLVW9ocqUKLsCC5CXdbqCmblAshOMAS6/keqq/sMZMZ19scR4PsZChSR7A=="
        crossOrigin=""
      />
      <div ref={mapRef} className="h-96 w-full rounded-lg" />
    </>
  )
}
