import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { MitigationStrategy } from "@/lib/mitigation-strategies"
import { CheckCircle2, Clock, DollarSign, Rocket, AlertCircle, Zap } from "lucide-react"

interface StrategyCardProps {
  strategy: MitigationStrategy
}

const categoryColors = {
  deflection: "bg-primary/10 text-primary border-primary/20",
  disruption: "bg-destructive/10 text-destructive border-destructive/20",
  civil: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  detection: "bg-secondary/10 text-secondary border-secondary/20",
}

const categoryLabels = {
  deflection: "Deflexión",
  disruption: "Disrupción",
  civil: "Protección Civil",
  detection: "Detección",
}

const statusColors = {
  operational: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  development: "bg-primary/10 text-primary border-primary/20",
  theoretical: "bg-muted text-muted-foreground border-muted",
}

const statusLabels = {
  operational: "Operacional",
  development: "En Desarrollo",
  theoretical: "Teórico",
}

export function StrategyCard({ strategy }: StrategyCardProps) {
  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80">
      {/* Header */}
      <div className="mb-4">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold leading-tight text-balance">{strategy.name}</h3>
          <Badge variant="outline" className={categoryColors[strategy.category]}>
            {categoryLabels[strategy.category]}
          </Badge>
        </div>
        <Badge variant="outline" className={statusColors[strategy.status]}>
          {statusLabels[strategy.status]}
        </Badge>
      </div>

      {/* Description */}
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{strategy.description}</p>

      {/* Effectiveness */}
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium">Efectividad</span>
          <span className="font-bold text-primary">{strategy.effectiveness}%</span>
        </div>
        <Progress value={strategy.effectiveness} className="h-2" />
      </div>

      {/* Key Info */}
      <div className="mb-4 space-y-2 text-sm">
        <div className="flex items-start gap-2">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <span className="font-medium">Tiempo requerido:</span>
            <span className="ml-1 text-muted-foreground">{strategy.timeRequired}</span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <DollarSign className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <span className="font-medium">Costo estimado:</span>
            <span className="ml-1 text-muted-foreground">{strategy.cost}</span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Rocket className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <span className="font-medium">Tecnología:</span>
            <span className="ml-1 text-muted-foreground">{strategy.technology}</span>
          </div>
        </div>
      </div>

      {/* Best For */}
      <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm">
        <div className="mb-1 flex items-center gap-2 font-medium text-primary">
          <Zap className="h-4 w-4" />
          Mejor para:
        </div>
        <p className="text-muted-foreground">{strategy.bestFor}</p>
      </div>

      {/* Advantages */}
      <div className="mb-3">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium">
          <CheckCircle2 className="h-4 w-4 text-chart-4" />
          Ventajas
        </div>
        <ul className="space-y-1 text-sm text-muted-foreground">
          {strategy.advantages.map((adv, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-chart-4" />
              <span>{adv}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Disadvantages */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium">
          <AlertCircle className="h-4 w-4 text-destructive" />
          Desventajas
        </div>
        <ul className="space-y-1 text-sm text-muted-foreground">
          {strategy.disadvantages.map((dis, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive" />
              <span>{dis}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
