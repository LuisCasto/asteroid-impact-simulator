export interface MitigationStrategy {
  id: string
  name: string
  category: "deflection" | "disruption" | "civil" | "detection"
  description: string
  effectiveness: number // 0-100
  timeRequired: string
  cost: string
  technology: string
  advantages: string[]
  disadvantages: string[]
  bestFor: string
  status: "operational" | "development" | "theoretical"
}

export const mitigationStrategies: MitigationStrategy[] = [
  {
    id: "kinetic-impactor",
    name: "Impactador Cinético",
    category: "deflection",
    description:
      "Enviar una nave espacial a alta velocidad para colisionar con el asteroide y cambiar su trayectoria mediante transferencia de momento.",
    effectiveness: 85,
    timeRequired: "5-10 años de anticipación",
    cost: "500M - 2B USD",
    technology: "Tecnología espacial actual",
    advantages: [
      "Tecnología probada (misión DART de NASA)",
      "No requiere materiales peligrosos",
      "Efectivo para asteroides pequeños a medianos",
      "Resultados predecibles",
    ],
    disadvantages: [
      "Requiere detección temprana",
      "Menos efectivo en asteroides grandes",
      "Puede fragmentar asteroides porosos",
      "Una sola oportunidad de impacto",
    ],
    bestFor: "Asteroides de 100-500m detectados con 5+ años de anticipación",
    status: "operational",
  },
  {
    id: "gravity-tractor",
    name: "Tractor Gravitacional",
    category: "deflection",
    description:
      "Posicionar una nave espacial cerca del asteroide para usar su atracción gravitacional y desviar lentamente su órbita.",
    effectiveness: 70,
    timeRequired: "10-20 años de anticipación",
    cost: "1B - 5B USD",
    technology: "Propulsión iónica avanzada",
    advantages: [
      "Método muy preciso y controlable",
      "No toca el asteroide (evita fragmentación)",
      "Funciona con cualquier composición",
      "Puede ajustarse durante la misión",
    ],
    disadvantages: [
      "Requiere mucho tiempo",
      "Alto consumo de combustible",
      "Costoso mantener la nave en posición",
      "Ineficiente para asteroides grandes",
    ],
    bestFor: "Asteroides pequeños con décadas de anticipación",
    status: "development",
  },
  {
    id: "nuclear-standoff",
    name: "Explosión Nuclear de Proximidad",
    category: "deflection",
    description:
      "Detonar un dispositivo nuclear cerca (no sobre) el asteroide para vaporizar material de su superficie y crear un empuje que cambie su trayectoria.",
    effectiveness: 95,
    timeRequired: "2-5 años de anticipación",
    cost: "2B - 10B USD",
    technology: "Armas nucleares espaciales",
    advantages: [
      "Más efectivo para asteroides grandes",
      "Funciona con menos tiempo de anticipación",
      "Gran cantidad de energía disponible",
      "Puede usarse como último recurso",
    ],
    disadvantages: [
      "Controversia política y tratados internacionales",
      "Riesgo de fragmentación",
      "Radiación espacial",
      "Requiere desarrollo de tecnología específica",
    ],
    bestFor: "Asteroides grandes (>1km) con tiempo limitado",
    status: "development",
  },
  {
    id: "laser-ablation",
    name: "Ablación Láser",
    category: "deflection",
    description:
      "Usar láseres de alta potencia para vaporizar material de la superficie del asteroide, creando un chorro que actúa como propulsor.",
    effectiveness: 75,
    timeRequired: "10-15 años de anticipación",
    cost: "3B - 8B USD",
    technology: "Láseres espaciales de alta potencia",
    advantages: [
      "Muy preciso y controlable",
      "Puede aplicarse gradualmente",
      "No requiere contacto físico",
      "Funciona con energía solar",
    ],
    disadvantages: [
      "Tecnología aún en desarrollo",
      "Requiere mucho tiempo",
      "Alto costo energético",
      "Efectividad depende de la composición",
    ],
    bestFor: "Asteroides pequeños con composición conocida",
    status: "theoretical",
  },
  {
    id: "mass-driver",
    name: "Impulsor de Masa",
    category: "deflection",
    description:
      "Aterrizar en el asteroide y usar un dispositivo electromagnético para lanzar material de su superficie, creando empuje por reacción.",
    effectiveness: 80,
    timeRequired: "15-25 años de anticipación",
    cost: "5B - 15B USD",
    technology: "Minería espacial y catapultas electromagnéticas",
    advantages: [
      "Usa el propio material del asteroide",
      "Empuje continuo y ajustable",
      "Puede combinarse con minería",
      "No requiere combustible externo",
    ],
    disadvantages: [
      "Requiere aterrizaje exitoso",
      "Muy largo tiempo de operación",
      "Tecnología compleja",
      "Difícil en asteroides giratorios",
    ],
    bestFor: "Asteroides grandes con décadas de anticipación",
    status: "theoretical",
  },
  {
    id: "nuclear-disruption",
    name: "Disrupción Nuclear",
    category: "disruption",
    description:
      "Detonar un dispositivo nuclear dentro o sobre el asteroide para fragmentarlo en piezas más pequeñas que se quemen en la atmósfera.",
    effectiveness: 60,
    timeRequired: "1-3 años de anticipación",
    cost: "1B - 5B USD",
    technology: "Penetradores nucleares",
    advantages: [
      "Opción de último recurso",
      "Funciona con poco tiempo",
      "Puede neutralizar asteroides muy grandes",
      "Tecnología nuclear existente",
    ],
    disadvantages: [
      "Crea múltiples fragmentos peligrosos",
      "Impredecible",
      "Controversia internacional",
      "Puede empeorar la situación",
    ],
    bestFor: "Último recurso cuando la deflexión no es posible",
    status: "development",
  },
  {
    id: "early-warning",
    name: "Sistema de Detección Temprana",
    category: "detection",
    description:
      "Red global de telescopios terrestres y espaciales para detectar y rastrear asteroides potencialmente peligrosos con décadas de anticipación.",
    effectiveness: 100,
    timeRequired: "Operación continua",
    cost: "500M - 2B USD (inicial) + 100M/año",
    technology: "Telescopios ópticos e infrarrojos",
    advantages: [
      "Prevención es la mejor defensa",
      "Más tiempo = más opciones",
      "Beneficia a toda la humanidad",
      "Tecnología actual disponible",
    ],
    disadvantages: [
      "Requiere financiamiento continuo",
      "No puede detectar todos los objetos",
      "Asteroides oscuros son difíciles de ver",
      "Necesita cooperación internacional",
    ],
    bestFor: "Prevención y preparación a largo plazo",
    status: "operational",
  },
  {
    id: "evacuation",
    name: "Evacuación y Preparación Civil",
    category: "civil",
    description:
      "Planes de evacuación masiva, refugios subterráneos y almacenamiento de suministros para proteger a la población en caso de impacto inevitable.",
    effectiveness: 40,
    timeRequired: "6 meses - 2 años",
    cost: "Variable según región",
    technology: "Infraestructura civil y logística",
    advantages: [
      "Salva vidas cuando la deflexión falla",
      "Tecnología disponible ahora",
      "Útil para otros desastres",
      "Puede implementarse rápidamente",
    ],
    disadvantages: [
      "No previene el impacto",
      "Limitado para impactos globales",
      "Requiere coordinación masiva",
      "Pánico y caos social",
    ],
    bestFor: "Impactos pequeños a medianos con ubicación conocida",
    status: "operational",
  },
]

export function getStrategiesByCategory(category: MitigationStrategy["category"]): MitigationStrategy[] {
  return mitigationStrategies.filter((s) => s.category === category)
}

export function getRecommendedStrategies(asteroidDiameter: number, yearsUntilImpact: number): MitigationStrategy[] {
  const strategies = [...mitigationStrategies]

  // Filtrar por tiempo disponible
  const filtered = strategies.filter((s) => {
    if (s.category === "detection") return true
    if (s.category === "civil") return yearsUntilImpact < 5

    const timeMatch = s.timeRequired.match(/(\d+)-?(\d+)?/)
    if (!timeMatch) return true

    const minYears = Number.parseInt(timeMatch[1])
    return yearsUntilImpact >= minYears
  })

  // Ordenar por efectividad
  return filtered.sort((a, b) => b.effectiveness - a.effectiveness)
}
