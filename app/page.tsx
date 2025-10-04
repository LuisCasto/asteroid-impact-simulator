import { Starfield } from "@/components/starfield"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertTriangle, Rocket, Shield, Telescope } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Starfield />

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-16">
          {/* Hero Section */}
          <div className="mb-16 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm backdrop-blur-sm">
              <AlertTriangle className="h-4 w-4 text-primary" />
              <span className="font-medium">Defensa Planetaria en Tiempo Real</span>
            </div>

            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
              Simulador de
              <br />
              <span className="text-primary">Impactos de Asteroides</span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Explora datos reales de NASA, simula impactos de asteroides y descubre las estrategias que la humanidad
              puede usar para proteger nuestro planeta.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/simulator">
                  <Rocket className="h-5 w-5" />
                  Iniciar Simulación
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent" asChild>
                <Link href="/asteroids">
                  <Telescope className="h-5 w-5" />
                  Ver Asteroides Cercanos
                </Link>
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="group border-border/50 bg-card/30 p-8 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/50">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 transition-transform group-hover:scale-110">
                <Telescope className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Datos Reales de NASA</h3>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                Accede a información actualizada de asteroides cercanos a la Tierra proporcionada por la API NeoWs de
                NASA.
              </p>
              <Button variant="link" className="h-auto p-0 text-primary" asChild>
                <Link href="/asteroids">Explorar asteroides →</Link>
              </Button>
            </Card>

            <Card className="group border-border/50 bg-card/30 p-8 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/50">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-secondary/10 transition-transform group-hover:scale-110">
                <Rocket className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Simulación Interactiva</h3>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                Configura parámetros del asteroide, selecciona ubicaciones de impacto y calcula las consecuencias con
                física real.
              </p>
              <Button variant="link" className="h-auto p-0 text-primary" asChild>
                <Link href="/simulator">Iniciar simulación →</Link>
              </Button>
            </Card>

            <Card className="group border-border/50 bg-card/30 p-8 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/50">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-chart-4/10 transition-transform group-hover:scale-110">
                <Shield className="h-7 w-7 text-chart-4" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Estrategias de Defensa</h3>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                Descubre las tecnologías y métodos que podemos usar para desviar o destruir asteroides peligrosos.
              </p>
              <Button variant="link" className="h-auto p-0 text-primary" asChild>
                <Link href="/mitigation">Ver estrategias →</Link>
              </Button>
            </Card>
          </div>

          {/* Stats Section */}
          <div className="mt-16">
            <Card className="border-border/50 bg-card/30 p-8 backdrop-blur-sm md:p-12">
              <h2 className="mb-8 text-center text-3xl font-bold">¿Por Qué es Importante?</h2>
              <div className="grid gap-8 md:grid-cols-3">
                <div className="text-center">
                  <div className="mb-2 text-4xl font-bold text-primary">25,000+</div>
                  <div className="text-sm text-muted-foreground">Asteroides cercanos catalogados</div>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-4xl font-bold text-primary">140m+</div>
                  <div className="text-sm text-muted-foreground">Tamaño mínimo para daño regional</div>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-4xl font-bold text-primary">66M</div>
                  <div className="text-sm text-muted-foreground">Años desde el último impacto masivo</div>
                </div>
              </div>
              <p className="mt-8 text-center leading-relaxed text-muted-foreground">
                Los impactos de asteroides son eventos raros pero potencialmente catastróficos. La detección temprana y
                la preparación son esenciales para la supervivencia de nuestra civilización.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
