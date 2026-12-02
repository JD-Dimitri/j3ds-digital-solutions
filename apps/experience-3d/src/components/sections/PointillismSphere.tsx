/**
 * PointillismSphere.tsx
 *
 * Sphère 3D ultra-dense composée de TOUS les mots du site (avec doublons).
 * ~3000 points-textes répartis aléatoirement sur une sphère.
 * Rotation lente, zoom possible.
 * Style : granulation fine, textes minuscules, or sur noir profond.
 */

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { SITE_WORDS } from '../../constants/videos'

const POINT_COUNT  = 3000
const SPHERE_R     = 8
const FONT_SIZE    = 0.045 // très petit — effet granulation
const GOLD         = '#C9A84C'
const GOLD_DIM     = 'rgba(201,168,76,0.35)'

// ── Génération des positions sur sphère (distribution uniforme) ──────────────
function fibonacci_sphere(n: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = []
  const phi = Math.PI * (3 - Math.sqrt(5)) // angle doré

  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = phi * i

    points.push(new THREE.Vector3(
      Math.cos(theta) * r * SPHERE_R,
      y * SPHERE_R,
      Math.sin(theta) * r * SPHERE_R,
    ))
  }
  return points
}

// ── Données pré-calculées ─────────────────────────────────────────────────────
function buildPointData() {
  const positions = fibonacci_sphere(POINT_COUNT)
  const wordBank  = [...SITE_WORDS]

  return positions.map((pos, i) => ({
    pos,
    word: wordBank[i % wordBank.length],
    // Variation subtile de taille
    scale: 0.7 + Math.random() * 0.6,
    // Variation de luminosité (or variable)
    alpha: 0.2 + Math.random() * 0.6,
  }))
}

// ── Sphère rotative ───────────────────────────────────────────────────────────
function WordSphere() {
  const groupRef = useRef<THREE.Group>(null!)
  const data     = useMemo(buildPointData, [])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.04  // rotation lente
    groupRef.current.rotation.x += delta * 0.008 // légère oscillation axiale
  })

  return (
    <group ref={groupRef}>
      {data.map((d, i) => (
        <Text
          key={i}
          position={d.pos}
          fontSize={FONT_SIZE * d.scale}
          color={d.alpha > 0.5 ? GOLD : GOLD_DIM}
          anchorX="center"
          anchorY="middle"
          // Les mots font face au centre → effet "imprimé sur sphère"
          onUpdate={(self) => self.lookAt(0, 0, 0)}
          characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789³·"
        >
          {d.word}
        </Text>
      ))}
    </group>
  )
}

// ── Composant React ───────────────────────────────────────────────────────────
export default function PointillismSphere() {
  return (
    <section
      className="relative w-full"
      style={{ height: '100vh', background: 'var(--void)' }}
    >
      {/* Titre section */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 text-center">
        <p className="lux-collection mb-2">Section · Identité</p>
        <h2 className="lux-title text-4xl md:text-5xl mb-4">
          L'Univers <span className="lux-gold">J3DS</span>
        </h2>
        <p className="lux-label" style={{ color: 'rgba(138,155,184,0.4)' }}>
          {POINT_COUNT} mots · Formation sphérique · Pincer pour zoomer
        </p>
      </div>

      {/* Canvas 3D */}
      <Canvas
        camera={{ position: [0, 0, 18], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.5} />
        <WordSphere />
        <OrbitControls
          enablePan={false}
          minDistance={5}
          maxDistance={25}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
          dampingFactor={0.05}
          enableDamping
        />
      </Canvas>

      {/* Gradient bas pour transition */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--obsidian), transparent)' }}
      />
    </section>
  )
}
