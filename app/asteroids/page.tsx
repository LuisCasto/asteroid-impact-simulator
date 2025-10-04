import { Suspense } from "react"
import { Starfield } from "@/components/starfield"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { AsteroidCard } from "@/components/asteroid-card"
import { fetchNearEarthAsteroids } from "@/lib/nasa-api"
import { ArrowLeft, AlertTriangle } from "lucide-react"
import Link from "next/link"

async function AsteroidsList() {
  const data = await fetchNearEarthAsteroids()

  // Aplanar todos los asteroides de todas las fechas
  const allAsteroids = Object.values(data.near_earth_objects).flat()

  // Ordenar por fecha de aproximación más cercana
  const sortedAsteroids = allAsteroids.sort((a, b) => {
    const dateA = new Date(a.close_approach_data[0].close_approach_date).getTime()
    const dateB = new Date(b.close_approach_data[0].close_approach_date).getTime()
    return dateA - dateB
  })

  const hazardousCount = sortedAsteroids.filter((a) => a.is_potentially_hazardous_asteroid).length

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="text-3xl font-bold text-primary">{sortedAsteroids.length}</div>
          <div className="text-sm text-muted-foreground">Asteroides Detectados</div>
        </Card>
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="text-3xl font-bold text-destructive">{hazardousCount}</div>
          <div className="text-sm text-muted-foreground">Potencialmente Peligrosos</div>
        </Card>
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="text-3xl font-bold text-secondary">7</div>
          <div className="text-sm text-muted-foreground">Días de Monitoreo</div>
        </Card>
      </div>

      {/* Alert for hazardous asteroids */}
      {hazardousCount > 0 && (
        <Card className="border-destructive/50 bg-destructive/5 p-4 backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <div>
              <h3 className="font-semibold text-destructive">Asteroides Potencialmente Peligrosos Detectados</h3>
              <p className="text-sm text-muted-foreground">
                Se han identificado {hazardousCount} asteroides clasificados como potencialmente peligrosos en los
                próximos 7 días.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Asteroids Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedAsteroids.map((asteroid) => (
          <AsteroidCard key={asteroid.id} asteroid={asteroid} />
        ))}
      </div>
    </div>
  )
}

function AsteroidsLoading() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
            <Skeleton className="mb-2 h-8 w-20" />
            <Skeleton className="h-4 w-32" />
          </Card>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
            <Skeleton className="mb-4 h-6 w-3/4" />
            <Skeleton className="mb-2 h-4 w-full" />
            <Skeleton className="mb-2 h-4 w-full" />
            <Skeleton className="mb-4 h-4 w-2/3" />
            <Skeleton className="h-10 w-full" />
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function AsteroidsPage() {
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
              Asteroides <span className="text-primary">Cercanos a la Tierra</span>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Datos en tiempo real de asteroides que pasarán cerca de la Tierra en los próximos 7 días, proporcionados
              por la API NeoWs de NASA.
            </p>
          </div>

          {/* Content */}
          <Suspense fallback={<AsteroidsLoading />}>
            <AsteroidsList />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
