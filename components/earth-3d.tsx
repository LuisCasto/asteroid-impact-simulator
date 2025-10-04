"use client"

import { useRef, useMemo, useState, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Sphere, Line, Html } from "@react-three/drei"
import * as THREE from "three"

interface Earth3DProps {
  selectedLocation?: { lat: number; lng: number }
  onLocationSelect?: (lat: number, lng: number) => void
  showImpact?: boolean
  impactRadius?: number
  damageRadii?: { label: string; radius: number; color: string }[]
}

// Convertir lat/lng a coordenadas 3D en una esfera
function latLngToVector3(lat: number, lng: number, radius = 2) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)

  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)

  return new THREE.Vector3(x, y, z)
}

function EarthSphere({ selectedLocation, onLocationSelect }: Earth3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && !hovered) {
      meshRef.current.rotation.y += 0.001
    }
  })

  const handleClick = (event: any) => {
    if (!onLocationSelect) return
    event.stopPropagation()

    const point = event.point
    const radius = 2

    // Convertir punto 3D a lat/lng
    const lat = 90 - Math.acos(point.y / radius) * (180 / Math.PI)
    const lng = ((Math.atan2(point.z, -point.x) * (180 / Math.PI) - 180 + 360) % 360) - 180

    onLocationSelect(lat, lng)
  }

  return (
    <Sphere
      ref={meshRef}
      args={[2, 64, 64]}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial
        color="#1a4d2e"
        roughness={0.8}
        metalness={0.2}
        emissive="#0a1f14"
        emissiveIntensity={0.2}
      />
    </Sphere>
  )
}

function AsteroidTrajectory({ targetPosition }: { targetPosition: THREE.Vector3 }) {
  const points = useMemo(() => {
    const trajectory = []
    const startDistance = 8
    const direction = targetPosition.clone().normalize()

    for (let i = 0; i <= 50; i++) {
      const t = i / 50
      const distance = startDistance - t * (startDistance - 2)
      const pos = direction.clone().multiplyScalar(distance)
      trajectory.push(pos)
    }

    return trajectory
  }, [targetPosition])

  return <Line points={points} color="#ff6b00" lineWidth={2} dashed dashScale={10} dashSize={0.5} gapSize={0.3} />
}

function Asteroid({ targetPosition, isImpacting }: { targetPosition: THREE.Vector3; isImpacting: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const progressRef = useRef(0)

  useEffect(() => {
    if (isImpacting) {
      progressRef.current = 0
    }
  }, [isImpacting])

  useFrame((state, delta) => {
    if (!meshRef.current || !isImpacting) return

    if (progressRef.current < 1) {
      progressRef.current = Math.min(progressRef.current + delta * 0.5, 1)

      const startDistance = 8
      const direction = targetPosition.clone().normalize()
      const distance = startDistance - progressRef.current * (startDistance - 2)
      const pos = direction.clone().multiplyScalar(distance)

      meshRef.current.position.copy(pos)
      meshRef.current.rotation.x += delta * 2
      meshRef.current.rotation.y += delta * 3
    }
  })

  if (!isImpacting) return null

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial color="#8b4513" roughness={0.9} metalness={0.1} />
    </mesh>
  )
}

function ImpactEffect({ position, isActive }: { position: THREE.Vector3; isActive: boolean }) {
  const explosionScaleRef = useRef(0)
  const explosionMeshRef = useRef<THREE.Mesh>(null)
  const shockwaveMeshRef = useRef<THREE.Mesh>(null)
  const particlesGroupRef = useRef<THREE.Group>(null)
  const particleDataRef = useRef<
    { mesh: THREE.Mesh; initialPos: THREE.Vector3; velocity: THREE.Vector3; basePos: THREE.Vector3 }[]
  >([])

  useEffect(() => {
    if (isActive && particlesGroupRef.current) {
      explosionScaleRef.current = 0

      // Limpiar partículas anteriores
      particleDataRef.current.forEach((p) => {
        particlesGroupRef.current?.remove(p.mesh)
      })
      particleDataRef.current = []

      // Crear partículas imperativamente
      const particles = Array.from({ length: 50 }).map((_, i) => {
        const angle = (i / 50) * Math.PI * 2
        const radius = 0.1 + Math.random() * 0.2
        const height = (Math.random() - 0.5) * 0.3
        const initialPos = new THREE.Vector3(Math.cos(angle) * radius, height, Math.sin(angle) * radius)
        const velocity = initialPos.clone().normalize().multiplyScalar(2)

        const geometry = new THREE.SphereGeometry(0.02, 8, 8)
        const material = new THREE.MeshBasicMaterial({ color: "#ff9900" })
        const mesh = new THREE.Mesh(geometry, material)

        mesh.position.copy(position.clone().add(initialPos))
        particlesGroupRef.current?.add(mesh)

        return {
          mesh,
          initialPos,
          velocity,
          basePos: position.clone(),
        }
      })

      particleDataRef.current = particles
    }
  }, [isActive, position])

  useFrame((state, delta) => {
    if (!isActive) return

    if (explosionScaleRef.current < 3) {
      explosionScaleRef.current += delta * 2

      if (explosionMeshRef.current) {
        explosionMeshRef.current.scale.setScalar(explosionScaleRef.current)
        const material = explosionMeshRef.current.material as THREE.MeshBasicMaterial
        material.opacity = Math.max(0, 1 - explosionScaleRef.current / 3)
      }

      if (shockwaveMeshRef.current) {
        shockwaveMeshRef.current.scale.setScalar(explosionScaleRef.current)
        const material = shockwaveMeshRef.current.material as THREE.MeshBasicMaterial
        material.opacity = Math.max(0, 0.5 - explosionScaleRef.current / 3)
      }
    }

    // Animar partículas usando mutación directa
    particleDataRef.current.forEach((particle) => {
      const offset = particle.velocity.clone().multiplyScalar(explosionScaleRef.current * 0.5)
      particle.mesh.position.copy(particle.basePos.clone().add(particle.initialPos).add(offset))
    })
  })

  if (!isActive) return null

  return (
    <>
      {/* Explosión principal */}
      <mesh ref={explosionMeshRef} position={position}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#ff3300" transparent opacity={1} side={THREE.DoubleSide} />
      </mesh>

      {/* Onda de choque */}
      <mesh ref={shockwaveMeshRef} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#ff6600" transparent opacity={0.5} side={THREE.DoubleSide} wireframe />
      </mesh>

      {/* Grupo de partículas (creadas imperativamente) */}
      <group ref={particlesGroupRef} />
    </>
  )
}

function DamageRadii({
  position,
  radii,
  show,
}: {
  position: THREE.Vector3
  radii: { label: string; radius: number; color: string }[]
  show: boolean
}) {
  if (!show) return null

  return (
    <>
      {radii.map((damage, i) => {
        // Convertir km a unidades de escena (aproximado)
        const radiusInScene = (damage.radius / 6371) * 2 // 6371 km = radio de la Tierra

        return (
          <group key={i}>
            <mesh position={position}>
              <sphereGeometry args={[2 + radiusInScene, 32, 32]} />
              <meshBasicMaterial color={damage.color} transparent opacity={0.15} side={THREE.DoubleSide} />
            </mesh>
            <Html position={position.clone().add(new THREE.Vector3(0, 2 + radiusInScene, 0))}>
              <div className="rounded bg-black/70 px-2 py-1 text-xs text-white backdrop-blur-sm">
                {damage.label}: {damage.radius} km
              </div>
            </Html>
          </group>
        )
      })}
    </>
  )
}

function ImpactMarker({ position }: { position: THREE.Vector3 }) {
  return (
    <>
      <mesh position={position}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>
      <mesh position={position}>
        <ringGeometry args={[0.08, 0.12, 32]} />
        <meshBasicMaterial color="#ff0000" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>
    </>
  )
}

function Scene({ selectedLocation, onLocationSelect, showImpact, damageRadii }: Earth3DProps) {
  const [isImpacting, setIsImpacting] = useState(false)
  const [showExplosion, setShowExplosion] = useState(false)

  const targetPosition = useMemo(() => {
    if (!selectedLocation) return new THREE.Vector3(0, 2, 0)
    return latLngToVector3(selectedLocation.lat, selectedLocation.lng)
  }, [selectedLocation])

  useEffect(() => {
    if (showImpact) {
      setIsImpacting(true)
      setShowExplosion(false)

      // Mostrar explosión después de que el asteroide llegue
      setTimeout(() => {
        setShowExplosion(true)
      }, 2000)
    } else {
      setIsImpacting(false)
      setShowExplosion(false)
    }
  }, [showImpact])

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />

      <EarthSphere selectedLocation={selectedLocation} onLocationSelect={onLocationSelect} />

      {selectedLocation && !showImpact && <ImpactMarker position={targetPosition} />}

      {selectedLocation && showImpact && (
        <>
          <AsteroidTrajectory targetPosition={targetPosition} />
          <Asteroid targetPosition={targetPosition} isImpacting={isImpacting} />
          <ImpactEffect position={targetPosition} isActive={showExplosion} />
          <DamageRadii position={targetPosition} radii={damageRadii || []} show={showExplosion} />
        </>
      )}

      <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
    </>
  )
}

export function Earth3D(props: Earth3DProps) {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <color attach="background" args={["#0a0a14"]} />
        <Scene {...props} />
      </Canvas>
    </div>
  )
}
