// Tipos para la API de NASA NeoWs
export interface NASAAsteroid {
  id: string
  name: string
  nasa_jpl_url: string
  absolute_magnitude_h: number
  estimated_diameter: {
    kilometers: {
      estimated_diameter_min: number
      estimated_diameter_max: number
    }
  }
  is_potentially_hazardous_asteroid: boolean
  close_approach_data: Array<{
    close_approach_date: string
    close_approach_date_full: string
    relative_velocity: {
      kilometers_per_second: string
      kilometers_per_hour: string
    }
    miss_distance: {
      astronomical: string
      lunar: string
      kilometers: string
    }
  }>
}

export interface NASAFeedResponse {
  element_count: number
  near_earth_objects: {
    [date: string]: NASAAsteroid[]
  }
}

const NASA_API_KEY = process.env.NASA_API_KEY || "DEMO_KEY"
const NASA_BASE_URL = "https://api.nasa.gov/neo/rest/v1"

export async function fetchNearEarthAsteroids(startDate?: string, endDate?: string) {
  const today = new Date()
  const start = startDate || today.toISOString().split("T")[0]
  const end = endDate || new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]

  const url = `${NASA_BASE_URL}/feed?start_date=${start}&end_date=${end}&api_key=${NASA_API_KEY}`

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache por 1 hora
    })

    if (!response.ok) {
      throw new Error(`NASA API error: ${response.status}`)
    }

    const data: NASAFeedResponse = await response.json()
    return data
  } catch (error) {
    console.error("Error fetching NASA data:", error)
    throw error
  }
}

export async function fetchAsteroidById(asteroidId: string) {
  const url = `${NASA_BASE_URL}/neo/${asteroidId}?api_key=${NASA_API_KEY}`

  try {
    const response = await fetch(url, {
      next: { revalidate: 86400 }, // Cache por 24 horas
    })

    if (!response.ok) {
      throw new Error(`NASA API error: ${response.status}`)
    }

    const data: NASAAsteroid = await response.json()
    return data
  } catch (error) {
    console.error("Error fetching asteroid details:", error)
    throw error
  }
}

export function formatAsteroidName(name: string): string {
  // Remover paréntesis y números del nombre
  return name.replace(/^$$\d+$$\s*/, "").trim()
}

export function getAsteroidDangerLevel(asteroid: NASAAsteroid): "low" | "medium" | "high" {
  if (asteroid.is_potentially_hazardous_asteroid) {
    return "high"
  }

  const avgDiameter =
    (asteroid.estimated_diameter.kilometers.estimated_diameter_min +
      asteroid.estimated_diameter.kilometers.estimated_diameter_max) /
    2

  if (avgDiameter > 1) {
    return "medium"
  }

  return "low"
}
