"use client"

import { useState } from "react"
import { Starfield } from "@/components/starfield"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StrategyCard } from "@/components/strategy-card"
import { mitigationStrategies, getStrategiesByCategory } from "@/lib/mitigation-strategies"
import { ArrowLeft, Shield, Rocket, Bomb, Users, Eye } from "lucide-react"
import Link from "next/link"

export default function MitigationPage() {
  const [activeTab, setActiveTab] = useState("all")

  const deflectionStrategies = getStrategiesByCategory("deflection")
  const disruptionStrategies = getStrategiesByCategory("disruption")
  const civilStrategies = getStrategiesByCategory("civil")
  const detectionStrategies = getStrategiesByCategory("detection")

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
              Estrategias de <span className="text-primary">Mitigación</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Explora las diferentes tecnologías y métodos que la humanidad puede usar para prevenir o mitigar el
              impacto de asteroides peligrosos.
            </p>
          </div>

          {/* Stats Overview */}
          <div className="mb-8 grid gap-4 md:grid-cols-4">
            <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Rocket className="h-5 w-5 text-primary" />
                <div className="text-2xl font-bold">{deflectionStrategies.length}</div>
              </div>
              <div className="text-sm text-muted-foreground">Métodos de Deflexión</div>
            </Card>
            <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Bomb className="h-5 w-5 text-destructive" />
                <div className="text-2xl font-bold">{disruptionStrategies.length}</div>
              </div>
              <div className="text-sm text-muted-foreground">Métodos de Disrupción</div>
            </Card>
            <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Eye className="h-5 w-5 text-secondary" />
                <div className="text-2xl font-bold">{detectionStrategies.length}</div>
              </div>
              <div className="text-sm text-muted-foreground">Sistemas de Detección</div>
            </Card>
            <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Users className="h-5 w-5 text-chart-4" />
                <div className="text-2xl font-bold">{civilStrategies.length}</div>
              </div>
              <div className="text-sm text-muted-foreground">Protección Civil</div>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="mb-8 grid w-full grid-cols-5 bg-card/30 backdrop-blur-sm">
              <TabsTrigger value="all">Todas</TabsTrigger>
              <TabsTrigger value="deflection">Deflexión</TabsTrigger>
              <TabsTrigger value="disruption">Disrupción</TabsTrigger>
              <TabsTrigger value="detection">Detección</TabsTrigger>
              <TabsTrigger value="civil">Civil</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              <div className="mb-6">
                <h2 className="mb-2 text-2xl font-bold">Todas las Estrategias</h2>
                <p className="text-muted-foreground">
                  Conjunto completo de métodos disponibles para la defensa planetaria.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {mitigationStrategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="deflection" className="space-y-6">
              <div className="mb-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Rocket className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Métodos de Deflexión</h2>
                    <p className="text-muted-foreground">Cambiar la trayectoria del asteroide sin destruirlo</p>
                  </div>
                </div>
                <Card className="border-primary/20 bg-primary/5 p-4 backdrop-blur-sm">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Los métodos de deflexión son generalmente preferidos porque mantienen el asteroide intacto, evitando
                    crear múltiples fragmentos peligrosos. Requieren detección temprana pero son más seguros y
                    predecibles.
                  </p>
                </Card>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {deflectionStrategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="disruption" className="space-y-6">
              <div className="mb-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                    <Bomb className="h-6 w-6 text-destructive" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Métodos de Disrupción</h2>
                    <p className="text-muted-foreground">Fragmentar o destruir el asteroide</p>
                  </div>
                </div>
                <Card className="border-destructive/20 bg-destructive/5 p-4 backdrop-blur-sm">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Los métodos de disrupción son opciones de último recurso cuando no hay tiempo suficiente para la
                    deflexión. Aunque pueden neutralizar la amenaza, existe el riesgo de crear múltiples fragmentos que
                    podrían causar daños distribuidos.
                  </p>
                </Card>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {disruptionStrategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="detection" className="space-y-6">
              <div className="mb-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                    <Eye className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Sistemas de Detección</h2>
                    <p className="text-muted-foreground">Identificar amenazas antes de que sea tarde</p>
                  </div>
                </div>
                <Card className="border-secondary/20 bg-secondary/5 p-4 backdrop-blur-sm">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    La detección temprana es la piedra angular de la defensa planetaria. Cuanto antes detectemos un
                    asteroide peligroso, más opciones tendremos para desviarlo y mayor será la probabilidad de éxito.
                  </p>
                </Card>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {detectionStrategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="civil" className="space-y-6">
              <div className="mb-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-4/10">
                    <Users className="h-6 w-6 text-chart-4" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Protección Civil</h2>
                    <p className="text-muted-foreground">Preparación y respuesta en caso de impacto</p>
                  </div>
                </div>
                <Card className="border-chart-4/20 bg-chart-4/5 p-4 backdrop-blur-sm">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Cuando la prevención no es posible, la preparación civil puede salvar millones de vidas. Incluye
                    evacuación, refugios, almacenamiento de suministros y planes de recuperación post-impacto.
                  </p>
                </Card>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {civilStrategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Call to Action */}
          <Card className="mt-12 border-primary/20 bg-primary/5 p-8 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/20">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-2xl font-bold">La Defensa Planetaria es Responsabilidad de Todos</h3>
                <p className="leading-relaxed text-muted-foreground">
                  La amenaza de impactos de asteroides es real, pero con detección temprana, tecnología adecuada y
                  cooperación internacional, podemos proteger nuestro planeta. El tiempo de actuar es ahora.
                </p>
              </div>
              <Button size="lg" className="gap-2" asChild>
                <Link href="/simulator">
                  <Rocket className="h-5 w-5" />
                  Probar Simulador
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
