"use client"

import { useState, useEffect } from "react"
import { MapPin, Search, Star, Clock, Wifi, Shield, Users, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import InteractiveMap from "@/components/interactive-map"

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

const mockSpaces: StudySpace[] = [
  {
    id: "1",
    name: "Biblioteca Central UFM",
    address: "Calle Manuel F. Ayau, Zona 10",
    rating: 4.8,
    distance: "0.5 km",
    price: "Gratis",
    amenities: ["Wifi", "Silencioso", "AC", "Seguridad"],
    image: "/modern-library-interior.png",
    available: true,
    capacity: 150,
    type: "biblioteca",
    lat: 14.6118,
    lng: -90.5024,
  },
  {
    id: "2",
    name: "Café Barista Zona 1",
    address: "6a Avenida, Centro Histórico",
    rating: 4.5,
    distance: "1.2 km",
    price: "Q25/hora",
    amenities: ["Wifi", "Café", "Enchufes", "Música suave"],
    image: "/cozy-coffee-shop-study-area.jpg",
    available: true,
    capacity: 30,
    type: "cafeteria",
    lat: 14.6407,
    lng: -90.5133,
  },
  {
    id: "3",
    name: "CoWork Guatemala",
    address: "Avenida La Reforma, Zona 9",
    rating: 4.7,
    distance: "2.1 km",
    price: "Q50/día",
    amenities: ["Wifi", "Salas privadas", "Impresora", "Seguridad 24/7"],
    image: "/modern-coworking-space.png",
    available: false,
    capacity: 80,
    type: "coworking",
    lat: 14.6099,
    lng: -90.5252,
  },
  {
    id: "4",
    name: "Biblioteca URL",
    address: "Campus Central, Zona 10",
    rating: 4.6,
    distance: "3.0 km",
    price: "Gratis",
    amenities: ["Wifi", "Silencioso", "Recursos digitales", "Estacionamiento"],
    image: "/university-library-study-hall.jpg",
    available: true,
    capacity: 200,
    type: "universidad",
    lat: 14.6021,
    lng: -90.489,
  },
]

export default function StudyHubApp() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSpace, setSelectedSpace] = useState<StudySpace | null>(null)
  const [filteredSpaces, setFilteredSpaces] = useState(mockSpaces)
  const [userLocation, setUserLocation] = useState<string>("Ciudad de Guatemala")

  useEffect(() => {
    // Simular geolocalización
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log("[v0] Ubicación obtenida:", position.coords)
          setUserLocation("Tu ubicación actual")
        },
        (error) => {
          console.log("[v0] Error de geolocalización:", error)
        },
      )
    }
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const filtered = mockSpaces.filter(
      (space) =>
        space.name.toLowerCase().includes(query.toLowerCase()) ||
        space.address.toLowerCase().includes(query.toLowerCase()) ||
        space.type.toLowerCase().includes(query.toLowerCase()),
    )
    setFilteredSpaces(filtered)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "biblioteca":
        return "bg-blue-100 text-blue-800"
      case "cafeteria":
        return "bg-orange-100 text-orange-800"
      case "coworking":
        return "bg-purple-100 text-purple-800"
      case "universidad":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-lg p-2">
                <MapPin className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">StudyHub</h1>
                <p className="text-sm text-muted-foreground">Espacios seguros para estudiar</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="hidden sm:flex">
                <MapPin className="h-3 w-3 mr-1" />
                {userLocation}
              </Badge>
              <Avatar>
                <AvatarImage src="/diverse-user-avatars.png" />
                <AvatarFallback>GT</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar con búsqueda y filtros */}
          <div className="lg:col-span-1 space-y-6">
            {/* Búsqueda */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Buscar espacios</CardTitle>
                <CardDescription>Encuentra el lugar perfecto para estudiar cerca de ti</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre, ubicación o tipo..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-3 w-3 mr-1" />
                    Todos
                  </Button>
                  <Button variant="outline" size="sm">
                    Bibliotecas
                  </Button>
                  <Button variant="outline" size="sm">
                    Cafeterías
                  </Button>
                  <Button variant="outline" size="sm">
                    Coworking
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Lista de espacios */}
            <div className="space-y-4">
              {filteredSpaces.map((space) => (
                <Card
                  key={space.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedSpace?.id === space.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedSpace(space)}
                >
                  <CardContent className="p-4">
                    <div className="flex space-x-3">
                      <img
                        src={space.image || "/placeholder.svg"}
                        alt={space.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <h3 className="font-semibold text-sm text-foreground truncate">{space.name}</h3>
                          <Badge variant={space.available ? "default" : "secondary"} className="ml-2 text-xs">
                            {space.available ? "Disponible" : "Ocupado"}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{space.address}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              <Star className="h-3 w-3 text-yellow-400 fill-current" />
                              <span className="text-xs text-muted-foreground ml-1">{space.rating}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{space.distance}</span>
                          </div>
                          <Badge className={`text-xs ${getTypeColor(space.type)}`}>{space.type}</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Mapa y detalles */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mapa interactivo */}
            <Card>
              <CardContent className="p-0">
                <InteractiveMap
                  spaces={filteredSpaces}
                  selectedSpace={selectedSpace}
                  onSpaceSelect={setSelectedSpace}
                />
              </CardContent>
            </Card>

            {/* Detalles del espacio seleccionado */}
            {selectedSpace && (
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{selectedSpace.name}</CardTitle>
                      <CardDescription className="flex items-center mt-1">
                        <MapPin className="h-4 w-4 mr-1" />
                        {selectedSpace.address}
                      </CardDescription>
                    </div>
                    <Badge variant={selectedSpace.available ? "default" : "secondary"} className="ml-4">
                      {selectedSpace.available ? "Disponible" : "Ocupado"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <img
                    src={selectedSpace.image || "/placeholder.svg"}
                    alt={selectedSpace.name}
                    className="w-full h-48 rounded-lg object-cover"
                  />

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <Star className="h-5 w-5 text-yellow-400 fill-current mx-auto mb-1" />
                      <p className="text-sm font-semibold">{selectedSpace.rating}</p>
                      <p className="text-xs text-muted-foreground">Calificación</p>
                    </div>
                    <div className="text-center">
                      <MapPin className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
                      <p className="text-sm font-semibold">{selectedSpace.distance}</p>
                      <p className="text-xs text-muted-foreground">Distancia</p>
                    </div>
                    <div className="text-center">
                      <Users className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
                      <p className="text-sm font-semibold">{selectedSpace.capacity}</p>
                      <p className="text-xs text-muted-foreground">Capacidad</p>
                    </div>
                    <div className="text-center">
                      <Clock className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
                      <p className="text-sm font-semibold">{selectedSpace.price}</p>
                      <p className="text-xs text-muted-foreground">Precio</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Servicios disponibles</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSpace.amenities.map((amenity, index) => (
                        <Badge key={index} variant="outline" className="flex items-center">
                          {amenity === "Wifi" && <Wifi className="h-3 w-3 mr-1" />}
                          {amenity === "Seguridad" && <Shield className="h-3 w-3 mr-1" />}
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <Button className="flex-1" disabled={!selectedSpace.available}>
                      {selectedSpace.available ? "Reservar ahora" : "No disponible"}
                    </Button>
                    <Button variant="outline">Ver más detalles</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
