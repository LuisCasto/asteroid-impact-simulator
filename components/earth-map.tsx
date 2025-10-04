"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { MapPin } from "lucide-react"

interface EarthMapProps {
  onLocationSelect: (lat: number, lng: number) => void
  selectedLocation?: { lat: number; lng: number }
}

export function EarthMap({ onLocationSelect, selectedLocation }: EarthMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hoveredLocation, setHoveredLocation] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      const container = canvas.parentElement
      if (container) {
        canvas.width = container.clientWidth
        canvas.height = container.clientHeight
      }
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Dibujar mapa simple de la Tierra
    const drawMap = () => {
      ctx.fillStyle = "#0a0a14"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Dibujar grid de latitud/longitud
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
      ctx.lineWidth = 1

      // Líneas de latitud
      for (let lat = -90; lat <= 90; lat += 30) {
        const y = ((90 - lat) / 180) * canvas.height
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Líneas de longitud
      for (let lng = -180; lng <= 180; lng += 30) {
        const x = ((lng + 180) / 360) * canvas.width
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }

      // Dibujar continentes simplificados
      ctx.fillStyle = "rgba(100, 200, 100, 0.3)"
      ctx.strokeStyle = "rgba(100, 200, 100, 0.5)"
      ctx.lineWidth = 2

      // Simplificación de continentes (coordenadas aproximadas)
      const continents = [
        // América del Norte
        [
          { lat: 70, lng: -100 },
          { lat: 50, lng: -130 },
          { lat: 30, lng: -120 },
          { lat: 20, lng: -100 },
          { lat: 10, lng: -80 },
          { lat: 30, lng: -70 },
          { lat: 50, lng: -60 },
          { lat: 70, lng: -80 },
        ],
        // América del Sur
        [
          { lat: 10, lng: -80 },
          { lat: -10, lng: -75 },
          { lat: -30, lng: -70 },
          { lat: -50, lng: -70 },
          { lat: -30, lng: -50 },
          { lat: -10, lng: -40 },
          { lat: 10, lng: -50 },
        ],
        // Europa
        [
          { lat: 70, lng: 10 },
          { lat: 60, lng: -10 },
          { lat: 40, lng: -10 },
          { lat: 35, lng: 10 },
          { lat: 40, lng: 30 },
          { lat: 60, lng: 40 },
          { lat: 70, lng: 30 },
        ],
        // África
        [
          { lat: 35, lng: -10 },
          { lat: 10, lng: -20 },
          { lat: -35, lng: 20 },
          { lat: -30, lng: 40 },
          { lat: 10, lng: 50 },
          { lat: 30, lng: 30 },
        ],
        // Asia
        [
          { lat: 70, lng: 60 },
          { lat: 50, lng: 40 },
          { lat: 20, lng: 50 },
          { lat: 10, lng: 100 },
          { lat: 40, lng: 120 },
          { lat: 70, lng: 140 },
          { lat: 70, lng: 100 },
        ],
        // Australia
        [
          { lat: -10, lng: 110 },
          { lat: -35, lng: 115 },
          { lat: -40, lng: 140 },
          { lat: -30, lng: 150 },
          { lat: -10, lng: 145 },
        ],
      ]

      continents.forEach((continent) => {
        ctx.beginPath()
        continent.forEach((point, i) => {
          const x = ((point.lng + 180) / 360) * canvas.width
          const y = ((90 - point.lat) / 180) * canvas.height
          if (i === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        })
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
      })

      // Dibujar ubicación seleccionada
      if (selectedLocation) {
        const x = ((selectedLocation.lng + 180) / 360) * canvas.width
        const y = ((90 - selectedLocation.lat) / 180) * canvas.height

        // Círculo de impacto
        ctx.fillStyle = "rgba(255, 100, 100, 0.3)"
        ctx.beginPath()
        ctx.arc(x, y, 30, 0, Math.PI * 2)
        ctx.fill()

        // Punto central
        ctx.fillStyle = "#ff4444"
        ctx.beginPath()
        ctx.arc(x, y, 5, 0, Math.PI * 2)
        ctx.fill()

        // Anillos de onda
        for (let i = 1; i <= 3; i++) {
          ctx.strokeStyle = `rgba(255, 100, 100, ${0.5 - i * 0.15})`
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.arc(x, y, 30 + i * 20, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      // Dibujar ubicación hover
      if (hoveredLocation) {
        const x = ((hoveredLocation.lng + 180) / 360) * canvas.width
        const y = ((90 - hoveredLocation.lat) / 180) * canvas.height

        ctx.fillStyle = "rgba(255, 200, 100, 0.5)"
        ctx.beginPath()
        ctx.arc(x, y, 8, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    drawMap()

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const lng = (x / canvas.width) * 360 - 180
      const lat = 90 - (y / canvas.height) * 180

      onLocationSelect(lat, lng)
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const lng = (x / canvas.width) * 360 - 180
      const lat = 90 - (y / canvas.height) * 180

      setHoveredLocation({ lat, lng })
      drawMap()
    }

    const handleMouseLeave = () => {
      setHoveredLocation(null)
      drawMap()
    }

    canvas.addEventListener("click", handleClick)
    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      canvas.removeEventListener("click", handleClick)
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [onLocationSelect, selectedLocation, hoveredLocation])

  return (
    <Card className="relative overflow-hidden border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-lg bg-background/80 px-3 py-2 text-sm backdrop-blur-sm">
        <MapPin className="h-4 w-4 text-primary" />
        <span className="font-medium">Haz clic para seleccionar ubicación de impacto</span>
      </div>
      <canvas ref={canvasRef} className="h-[500px] w-full cursor-crosshair" />
      {selectedLocation && (
        <div className="absolute bottom-4 right-4 rounded-lg bg-background/80 px-3 py-2 text-sm backdrop-blur-sm">
          <div className="font-mono">
            Lat: {selectedLocation.lat.toFixed(2)}° | Lng: {selectedLocation.lng.toFixed(2)}°
          </div>
        </div>
      )}
    </Card>
  )
}
