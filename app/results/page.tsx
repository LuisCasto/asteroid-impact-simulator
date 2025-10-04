"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Starfield } from "@/components/starfield"
import { Button } from "@/components/ui/button"
import { ResultsVisualization } from "@/components/results-visualization"
import { calculateImpactEffects, type ImpactResults } from "@/lib/impact-calculator"
import { ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"

function ResultsContent() {
  const searchParams = useSearchParams()
  const [results, setResults] = useState<ImpactResults | null>(null)

  useEffect(() => {
    const lat = Number.parseFloat(searchParams.get("lat") || "0")
    const lng = Number.parseFloat(searchParams.get("lng") || "0")
    const diameter = Number.parseFloat(searchParams.get("diameter") || "1")
    const velocity = Number.parseFloat(searchParams.get("velocity") || "20")
    const angle = Number.parseFloat(searchParams.get("angle") || "45")
    const density = Number.parseFloat(searchParams.get("density") || "2600")
    const targetType = (searchParams.get("target") || "sedimentary") as "water" | "sedimentary" | "crystalline"

    const calculatedResults = calculateImpactEffects({
      diameter,
      velocity,
      angle,
      density,
      targetType,
      distance: 100, // 100 km del punto de impacto para cálculos
    })

    setResults(calculatedResults)
  }, [searchParams])

  if (!results) {
    return <div className="text-center">Calculando resultados...</div>
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" className="mb-4 gap-2" asChild>
          <Link href="/simulator">
            <ArrowLeft className="h-4 w-4" />
            Volver al Simulador
          </Link>
        </Button>

        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          Resultados de la <span className="text-primary">Simulación</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Análisis detallado de las consecuencias del impacto basado en modelos físicos y datos científicos.
        </p>
      </div>

      {/* Results */}
      <ResultsVisualization results={results} />

      {/* Actions */}
      <div className="flex flex-wrap gap-4">
        <Button className="gap-2" asChild>
          <Link href="/mitigation">
            <Share2 className="h-4 w-4" />
            Ver Estrategias de Mitigación
          </Link>
        </Button>
        <Button variant="outline" className="gap-2 bg-transparent" asChild>
          <Link href="/simulator">
            <ArrowLeft className="h-4 w-4" />
            Nueva Simulación
          </Link>
        </Button>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <div className="relative min-h-screen">
      <Starfield />

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          <Suspense fallback={<div className="text-center">Cargando...</div>}>
            <ResultsContent />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
