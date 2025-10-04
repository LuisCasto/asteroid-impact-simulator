// Calculadora de efectos de impacto basada en física real
// Inspirada en el Earth Impact Effects Program

export interface ImpactResults {
  // Energía
  kineticEnergy: number // Joules
  tntEquivalent: number // Megatones

  // Cráter
  transientCraterDiameter: number // metros
  finalCraterDiameter: number // metros
  craterDepth: number // metros

  // Efectos sísmicos
  richterMagnitude: number
  mercalliIntensity: string

  // Efectos térmicos
  thermalRadiation: number // J/m²
  thermalExposure: string
  fireball: {
    diameter: number // metros
    duration: number // segundos
  }

  // Onda de choque
  airblast: {
    overpressure: number // Pa
    windVelocity: number // m/s
    damage: string
  }

  // Radio de efectos
  effectRadius: {
    total: number // km
    severe: number // km
    moderate: number // km
  }
}

export interface ImpactParameters {
  diameter: number // km
  velocity: number // km/s
  angle: number // grados
  density: number // kg/m³
  targetType: "water" | "sedimentary" | "crystalline"
  distance?: number // km desde el punto de impacto
}

const G = 9.81 // m/s²
const TNT_EQUIVALENT = 4.184e15 // Joules por megatón

export function calculateImpactEffects(params: ImpactParameters): ImpactResults {
  const { diameter, velocity, angle, density, targetType } = params
  const distance = params.distance || 100 // distancia por defecto para cálculos

  // Convertir unidades
  const radiusM = (diameter * 1000) / 2 // radio en metros
  const velocityMS = velocity * 1000 // velocidad en m/s
  const angleRad = (angle * Math.PI) / 180

  // Calcular masa del proyectil
  const volume = (4 / 3) * Math.PI * Math.pow(radiusM, 3)
  const mass = volume * density

  // Energía cinética
  const kineticEnergy = 0.5 * mass * Math.pow(velocityMS, 2)
  const tntEquivalent = kineticEnergy / TNT_EQUIVALENT

  // Parámetros del objetivo
  const targetDensity = targetType === "water" ? 1000 : targetType === "sedimentary" ? 2500 : 2750
  const targetStrength = targetType === "water" ? 0 : targetType === "sedimentary" ? 2.5e7 : 6e7

  // Cálculo del cráter usando Pi-scaling
  const impactVelocity = velocityMS * Math.sin(angleRad)
  const couplingParameter = Math.pow(density / targetDensity, 1 / 3)

  // Diámetro del cráter transitorio
  const transientCraterDiameter =
    1.161 * couplingParameter * Math.pow(G, -0.22) * Math.pow(impactVelocity, 0.44) * Math.pow(radiusM * 2, 0.78)

  // Diámetro final del cráter (con colapso gravitacional)
  let finalCraterDiameter = transientCraterDiameter
  if (transientCraterDiameter > 3000) {
    // Cráteres complejos
    finalCraterDiameter = 1.17 * Math.pow(transientCraterDiameter, 1.13)
  }

  // Profundidad del cráter
  const craterDepth = finalCraterDiameter / 5

  // Magnitud sísmica (escala Richter)
  const richterMagnitude = Math.min(0.67 * Math.log10(kineticEnergy) - 5.87, 13)

  // Intensidad Mercalli
  const mercalliIntensity = getMercalliIntensity(richterMagnitude, distance)

  // Bola de fuego
  const fireballDiameter = 2.5 * radiusM * 2
  const fireballDuration = Math.sqrt(fireballDiameter / (2 * G))

  // Radiación térmica
  const thermalRadiation = (0.3 * kineticEnergy) / (4 * Math.PI * Math.pow(distance * 1000, 2))
  const thermalExposure = getThermalExposure(thermalRadiation)

  // Onda de choque atmosférica
  const overpressure = calculateOverpressure(tntEquivalent, distance)
  const windVelocity = calculateWindVelocity(overpressure)
  const damage = getDamageDescription(overpressure)

  // Radios de efecto
  const effectRadius = {
    total: calculateEffectRadius(tntEquivalent, 1000), // 1 kPa
    severe: calculateEffectRadius(tntEquivalent, 50000), // 50 kPa
    moderate: calculateEffectRadius(tntEquivalent, 10000), // 10 kPa
  }

  return {
    kineticEnergy,
    tntEquivalent,
    transientCraterDiameter,
    finalCraterDiameter,
    craterDepth,
    richterMagnitude,
    mercalliIntensity,
    thermalRadiation,
    thermalExposure,
    fireball: {
      diameter: fireballDiameter,
      duration: fireballDuration,
    },
    airblast: {
      overpressure,
      windVelocity,
      damage,
    },
    effectRadius,
  }
}

function getMercalliIntensity(richter: number, distance: number): string {
  const intensity = richter - 1.66 * Math.log10(distance) + 3.5

  if (intensity >= 10) return "X - XI (Catastrófico)"
  if (intensity >= 8) return "VIII - IX (Severo)"
  if (intensity >= 6) return "VI - VII (Fuerte)"
  if (intensity >= 4) return "IV - V (Moderado)"
  return "I - III (Leve)"
}

function getThermalExposure(radiation: number): string {
  if (radiation > 1e8) return "Vaporización instantánea"
  if (radiation > 1e7) return "Ignición de materiales inflamables"
  if (radiation > 1e6) return "Quemaduras de tercer grado"
  if (radiation > 1e5) return "Quemaduras de segundo grado"
  if (radiation > 1e4) return "Quemaduras de primer grado"
  return "Calor perceptible"
}

function calculateOverpressure(megatons: number, distanceKm: number): number {
  // Fórmula simplificada de sobrepresión
  const scaledDistance = distanceKm / Math.pow(megatons, 1 / 3)

  if (scaledDistance < 0.1) return 1e6 // 1 MPa
  if (scaledDistance < 1) return 1e5 / scaledDistance
  if (scaledDistance < 10) return 5e4 / Math.pow(scaledDistance, 2)
  return 1e3 / Math.pow(scaledDistance, 3)
}

function calculateWindVelocity(overpressure: number): number {
  // Velocidad del viento basada en sobrepresión
  return Math.sqrt((5 * overpressure) / 1.225) // densidad del aire = 1.225 kg/m³
}

function getDamageDescription(overpressure: number): string {
  const kPa = overpressure / 1000

  if (kPa > 100) return "Destrucción total de estructuras"
  if (kPa > 50) return "Colapso de edificios de concreto"
  if (kPa > 20) return "Destrucción de edificios residenciales"
  if (kPa > 10) return "Daño severo a estructuras"
  if (kPa > 5) return "Rotura de ventanas y daño moderado"
  if (kPa > 1) return "Rotura de ventanas"
  return "Efectos menores"
}

function calculateEffectRadius(megatons: number, pressureThreshold: number): number {
  // Calcular radio donde la sobrepresión alcanza el umbral
  const scaledDistance = Math.pow(5e4 / pressureThreshold, 1 / 2)
  return scaledDistance * Math.pow(megatons, 1 / 3)
}
