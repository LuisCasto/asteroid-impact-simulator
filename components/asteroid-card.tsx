import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Calendar, Gauge, Ruler, Zap } from "lucide-react"
import type { NASAAsteroid } from "@/lib/nasa-api"
import { formatAsteroidName, getAsteroidDangerLevel } from "@/lib/nasa-api"
import Link from "next/link"

interface AsteroidCardProps {
  asteroid: NASAAsteroid
}

export function AsteroidCard({ asteroid }: AsteroidCardProps) {
  const closeApproach = asteroid.close_approach_data[0]
  const avgDiameter =
    (asteroid.estimated_diameter.kilometers.estimated_diameter_min +
      asteroid.estimated_diameter.kilometers.estimated_diameter_max) /
    2
  const dangerLevel = getAsteroidDangerLevel(asteroid)

  const dangerColors = {
    low: "bg-chart-4/10 text-chart-4 border-chart-4/20",
    medium: "bg-primary/10 text-primary border-primary/20",
    high: "bg-destructive/10 text-destructive border-destructive/20",
  }

  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="mb-2 text-lg font-semibold leading-tight text-balance">{formatAsteroidName(asteroid.name)}</h3>
          <div className="flex flex-wrap gap-2">
            {asteroid.is_potentially_hazardous_asteroid && (
              <Badge variant="destructive" className="gap-1">
                <AlertTriangle className="h-3 w-3" />
                Potencialmente Peligroso
              </Badge>
            )}
            <Badge variant="outline" className={dangerColors[dangerLevel]}>
              Nivel {dangerLevel === "low" ? "Bajo" : dangerLevel === "medium" ? "Medio" : "Alto"}
            </Badge>
          </div>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-4 w-4 text-primary" />
          <span className="font-medium">Aproximación:</span>
          <span>{new Date(closeApproach.close_approach_date).toLocaleDateString("es-ES")}</span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground">
          <Ruler className="h-4 w-4 text-primary" />
          <span className="font-medium">Diámetro:</span>
          <span>{avgDiameter.toFixed(2)} km</span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground">
          <Zap className="h-4 w-4 text-primary" />
          <span className="font-medium">Velocidad:</span>
          <span>{Number.parseFloat(closeApproach.relative_velocity.kilometers_per_second).toFixed(2)} km/s</span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground">
          <Gauge className="h-4 w-4 text-primary" />
          <span className="font-medium">Distancia:</span>
          <span>{Number.parseFloat(closeApproach.miss_distance.lunar).toFixed(2)} distancias lunares</span>
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        <Button size="sm" className="flex-1" asChild>
          <Link href={`/simulator?asteroidId=${asteroid.id}`}>Simular Impacto</Link>
        </Button>
        <Button size="sm" variant="outline" className="bg-transparent" asChild>
          <a href={asteroid.nasa_jpl_url} target="_blank" rel="noopener noreferrer">
            Ver en NASA
          </a>
        </Button>
      </div>
    </Card>
  )
}
