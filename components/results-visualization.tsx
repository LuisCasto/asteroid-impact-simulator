"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { ImpactResults } from "@/lib/impact-calculator"
import { Activity, Flame, Mountain, Radio, Waves, Zap } from "lucide-react"

interface ResultsVisualizationProps {
  results: ImpactResults
}

export function ResultsVisualization({ results }: ResultsVisualizationProps) {
  const formatScientific = (num: number): string => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)} × 10⁹`
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)} × 10⁶`
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)} × 10³`
    return num.toFixed(2)
  }

  const getDangerLevel = (): { level: string; color: string; progress: number } => {
    if (results.tntEquivalent > 1000) {
      return { level: "Extinción Masiva", color: "text-destructive", progress: 100 }
    }
    if (results.tntEquivalent > 100) {
      return { level: "Catastrófico Global", color: "text-destructive", progress: 90 }
    }
    if (results.tntEquivalent > 10) {
      return { level: "Catastrófico Regional", color: "text-primary", progress: 70 }
    }
    if (results.tntEquivalent > 1) {
      return { level: "Devastador Local", color: "text-primary", progress: 50 }
    }
    return { level: "Daño Localizado", color: "text-chart-4", progress: 30 }
  }

  const danger = getDangerLevel()

  return (
    <div className="space-y-6">
      {/* Nivel de Peligro General */}
      <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-2xl font-bold">Nivel de Peligro</h3>
          <Badge variant="destructive" className="text-lg">
            {danger.level}
          </Badge>
        </div>
        <Progress value={danger.progress} className="h-3" />
        <p className="mt-4 text-sm text-muted-foreground">
          Este impacto liberaría una energía equivalente a{" "}
          <span className="font-bold text-primary">{formatScientific(results.tntEquivalent)} megatones de TNT</span>
        </p>
      </Card>

      {/* Grid de Resultados */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Energía */}
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Energía de Impacto</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-muted-foreground">Energía Cinética</div>
              <div className="text-2xl font-bold">{formatScientific(results.kineticEnergy)} J</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Equivalente TNT</div>
              <div className="text-2xl font-bold text-primary">{formatScientific(results.tntEquivalent)} MT</div>
            </div>
          </div>
        </Card>

        {/* Cráter */}
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
              <Mountain className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold">Formación de Cráter</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-muted-foreground">Diámetro Final</div>
              <div className="text-2xl font-bold">{(results.finalCraterDiameter / 1000).toFixed(2)} km</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Profundidad</div>
              <div className="text-2xl font-bold text-secondary">{results.craterDepth.toFixed(0)} m</div>
            </div>
          </div>
        </Card>

        {/* Efectos Sísmicos */}
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
              <Activity className="h-6 w-6 text-destructive" />
            </div>
            <h3 className="text-xl font-semibold">Efectos Sísmicos</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-muted-foreground">Magnitud Richter</div>
              <div className="text-2xl font-bold">{results.richterMagnitude.toFixed(1)}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Intensidad Mercalli</div>
              <div className="text-lg font-bold text-destructive">{results.mercalliIntensity}</div>
            </div>
          </div>
        </Card>

        {/* Efectos Térmicos */}
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10">
              <Flame className="h-6 w-6 text-chart-3" />
            </div>
            <h3 className="text-xl font-semibold">Efectos Térmicos</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-muted-foreground">Diámetro de Bola de Fuego</div>
              <div className="text-2xl font-bold">{(results.fireball.diameter / 1000).toFixed(2)} km</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Exposición Térmica</div>
              <div className="text-sm font-bold text-chart-3">{results.thermalExposure}</div>
            </div>
          </div>
        </Card>

        {/* Onda de Choque */}
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-4/10">
              <Waves className="h-6 w-6 text-chart-4" />
            </div>
            <h3 className="text-xl font-semibold">Onda de Choque</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-muted-foreground">Velocidad del Viento</div>
              <div className="text-2xl font-bold">{results.airblast.windVelocity.toFixed(0)} m/s</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Daño Estructural</div>
              <div className="text-sm font-bold text-chart-4">{results.airblast.damage}</div>
            </div>
          </div>
        </Card>

        {/* Radio de Efectos */}
        <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-5/10">
              <Radio className="h-6 w-6 text-chart-5" />
            </div>
            <h3 className="text-xl font-semibold">Radio de Efectos</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Daño Severo</span>
              <span className="font-bold text-destructive">{results.effectRadius.severe.toFixed(1)} km</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Daño Moderado</span>
              <span className="font-bold text-primary">{results.effectRadius.moderate.toFixed(1)} km</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Efectos Totales</span>
              <span className="font-bold text-chart-4">{results.effectRadius.total.toFixed(1)} km</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
