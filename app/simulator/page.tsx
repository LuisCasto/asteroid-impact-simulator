"use client"

import { useState } from "react"
import { Starfield } from "@/components/starfield"
import { Button } from "@/components/ui/button"
import { Earth3D } from "@/components/earth-3d"
import { ImpactControls, type ImpactParameters } from "@/components/impact-controls"
import { ArrowLeft, Play, RotateCcw, Globe } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SimulatorPage() {
  const searchParams = useSearchParams()
  const asteroidId = searchParams.get("asteroidId")

  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [parameters, setParameters] = useState<ImpactParameters>({
    diameter: 1.0,
    velocity: 20,
    angle: 45,
    density: 2600,
    targetType: "sedimentary",
  })

  const [isSimulating, setIsSimulating] = useState(false)
  const [showImpactAnimation, setShowImpactAnimation] = useState(false)

  const handleSimulate = () => {
    if (!selectedLocation) {
      alert("Por favor selecciona una ubicación en el mapa")
      return
    }
    setIsSimulating(true)
    setShowImpactAnimation(true)

    // Esperar a que termine la animación antes de redirigir
    setTimeout(() => {
      window.location.href = `/results?lat=${selectedLocation.lat}&lng=${selectedLocation.lng}&diameter=${parameters.diameter}&velocity=${parameters.velocity}&angle=${parameters.angle}&density=${parameters.density}&target=${parameters.targetType}`
    }, 4000)
  }

  const handleReset = () => {
    setSelectedLocation(null)
    setParameters({
      diameter: 1.0,
      velocity: 20,
      angle: 45,
      density: 2600,
      targetType: "sedimentary",
    })
    setIsSimulating(false)
    setShowImpactAnimation(false)
  }

  const damageRadii = selectedLocation
    ? [
        { label: "Cráter", radius: parameters.diameter * 10, color: "#ff0000" },
        { label: "Destrucción total", radius: parameters.diameter * 30, color: "#ff6600" },
        { label: "Daño severo", radius: parameters.diameter * 60, color: "#ff9900" },
        { label: "Daño moderado", radius: parameters.diameter * 100, color: "#ffcc00" },
      ]
    : []

  return (
    <div className="relative min-h-screen">
      <Starfield />

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <Button variant="ghost" className="mb-4 gap-2" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Volver al Inicio
              </Link>
            </Button>

            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Simulador de <span className="text-primary">Impactos</span>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Configura los parámetros del asteroide y selecciona una ubicación en el mapa para simular el impacto y
              calcular sus consecuencias.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Tabs defaultValue="3d" className="w-full">
                <TabsList className="mb-4 grid w-full grid-cols-1">
                  <TabsTrigger value="3d" className="gap-2">
                    <Globe className="h-4 w-4" />
                    Visualización 3D
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="3d" className="mt-0">
                  <div className="overflow-hidden rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm">
                    <div className="h-[600px] w-full">
                      <Earth3D
                        selectedLocation={selectedLocation || undefined}
                        onLocationSelect={(lat, lng) => {
                          if (!isSimulating) {
                            setSelectedLocation({ lat, lng })
                          }
                        }}
                        showImpact={showImpactAnimation}
                        damageRadii={damageRadii}
                      />
                    </div>
                    <div className="border-t border-border/50 bg-background/50 p-4 text-center text-sm text-muted-foreground">
                      Haz clic en el globo para seleccionar la ubicación del impacto. Usa el mouse para rotar y hacer
                      zoom.
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Controls - Takes 1 column */}
            <div className="space-y-6">
              <ImpactControls parameters={parameters} onParametersChange={setParameters} />

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <Button
                  size="lg"
                  className="w-full gap-2"
                  onClick={handleSimulate}
                  disabled={!selectedLocation || isSimulating}
                >
                  <Play className="h-5 w-5" />
                  {isSimulating ? "Simulando..." : "Simular Impacto"}
                </Button>
                <Button size="lg" variant="outline" className="w-full gap-2 bg-transparent" onClick={handleReset}>
                  <RotateCcw className="h-5 w-5" />
                  Reiniciar
                </Button>
              </div>

              {/* Info */}
              {selectedLocation && (
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm">
                  <p className="font-semibold text-primary">Ubicación Seleccionada</p>
                  <p className="mt-1 font-mono text-muted-foreground">
                    Latitud: {selectedLocation.lat.toFixed(4)}°
                    <br />
                    Longitud: {selectedLocation.lng.toFixed(4)}°
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
