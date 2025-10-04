"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

export interface ImpactParameters {
  diameter: number
  velocity: number
  angle: number
  density: number
  targetType: "water" | "sedimentary" | "crystalline"
}

interface ImpactControlsProps {
  parameters: ImpactParameters
  onParametersChange: (parameters: ImpactParameters) => void
}

const densityPresets = {
  ice: 917,
  rock: 2600,
  iron: 7800,
}

const targetTypes = {
  water: "Océano",
  sedimentary: "Roca Sedimentaria",
  crystalline: "Roca Cristalina",
}

export function ImpactControls({ parameters, onParametersChange }: ImpactControlsProps) {
  const updateParameter = (key: keyof ImpactParameters, value: number | string) => {
    onParametersChange({ ...parameters, [key]: value })
  }

  return (
    <Card className="border-border/50 bg-card/30 p-6 backdrop-blur-sm">
      <h3 className="mb-6 text-xl font-semibold">Parámetros del Asteroide</h3>

      <div className="space-y-6">
        {/* Diámetro */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="diameter">Diámetro del Asteroide</Label>
            <Badge variant="outline" className="font-mono">
              {parameters.diameter.toFixed(1)} km
            </Badge>
          </div>
          <Slider
            id="diameter"
            min={0.1}
            max={10}
            step={0.1}
            value={[parameters.diameter]}
            onValueChange={([value]) => updateParameter("diameter", value)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0.1 km</span>
            <span>10 km</span>
          </div>
        </div>

        {/* Velocidad */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="velocity">Velocidad de Impacto</Label>
            <Badge variant="outline" className="font-mono">
              {parameters.velocity.toFixed(1)} km/s
            </Badge>
          </div>
          <Slider
            id="velocity"
            min={11}
            max={72}
            step={1}
            value={[parameters.velocity]}
            onValueChange={([value]) => updateParameter("velocity", value)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>11 km/s (mínimo)</span>
            <span>72 km/s (máximo)</span>
          </div>
        </div>

        {/* Ángulo */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="angle">Ángulo de Impacto</Label>
            <Badge variant="outline" className="font-mono">
              {parameters.angle}°
            </Badge>
          </div>
          <Slider
            id="angle"
            min={15}
            max={90}
            step={5}
            value={[parameters.angle]}
            onValueChange={([value]) => updateParameter("angle", value)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>15° (rasante)</span>
            <span>90° (vertical)</span>
          </div>
        </div>

        {/* Densidad */}
        <div className="space-y-3">
          <Label htmlFor="density">Composición del Asteroide</Label>
          <Select
            value={parameters.density.toString()}
            onValueChange={(value) => updateParameter("density", Number.parseInt(value))}
          >
            <SelectTrigger id="density">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={densityPresets.ice.toString()}>Hielo ({densityPresets.ice} kg/m³)</SelectItem>
              <SelectItem value={densityPresets.rock.toString()}>Roca ({densityPresets.rock} kg/m³)</SelectItem>
              <SelectItem value={densityPresets.iron.toString()}>Hierro ({densityPresets.iron} kg/m³)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tipo de objetivo */}
        <div className="space-y-3">
          <Label htmlFor="target">Tipo de Superficie</Label>
          <Select value={parameters.targetType} onValueChange={(value) => updateParameter("targetType", value)}>
            <SelectTrigger id="target">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="water">{targetTypes.water}</SelectItem>
              <SelectItem value="sedimentary">{targetTypes.sedimentary}</SelectItem>
              <SelectItem value="crystalline">{targetTypes.crystalline}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  )
}
