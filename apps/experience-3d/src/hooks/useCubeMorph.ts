/**
 * useCubeMorph.ts
 *
 * Gère toute la progression géométrique du cube immersif :
 *
 *  Phase 1 — CUBE-1   (t=0→30s)  : BoxGeometry 1 seg/face (12 triangles)
 *  Phase 2 — CUBE-2   (t=30→45s) : 2 seg/face  (48 triangles)
 *  Phase 3 — CUBE-4   (t=45→60s) : 4 seg/face  (192 triangles)
 *  Phase 4 — CUBE-8   (t=60→75s) : 8 seg/face  (768 triangles)
 *  Phase 5 — CUBE-16  (t=75→90s) : 16 seg/face (3072 triangles → quasi-lisse)
 *  Phase 6 — MORPHING (t=90→120s): interpolation progressive vers sphère
 *  Phase 7 — SPHERE   (t≥120s)   : sphère complète, exploration libre
 *
 * L'idée clé :
 *   Pour le morphing, on garde exactement les mêmes vertices que BoxGeometry(n=16)
 *   mais on normalise progressivement chaque position vers une sphère de rayon R.
 *   Ceci préserve les groupes de matériaux (6 faces vidéo) tout au long de la
 *   transformation — les vidéos restent visibles sur les 6 faces pendant le morph.
 */

import { useRef, useState, useCallback, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { CubeGeomPhase } from '../types'

// ── Paramètres de timing ──────────────────────────────────────────────────────
const PHASE_SEGMENTS: Record<CubeGeomPhase, number> = {
  'cube-1':  1,
  'cube-2':  2,
  'cube-4':  4,
  'cube-8':  8,
  'cube-16': 16,
  'morphing':16, // même géométrie que cube-16, on anime les positions
  'sphere':  16,
}

const PHASE_TIMES = [
  { phase: 'cube-1'  as CubeGeomPhase, start: 0,   end: 30  },
  { phase: 'cube-2'  as CubeGeomPhase, start: 30,  end: 45  },
  { phase: 'cube-4'  as CubeGeomPhase, start: 45,  end: 60  },
  { phase: 'cube-8'  as CubeGeomPhase, start: 60,  end: 75  },
  { phase: 'cube-16' as CubeGeomPhase, start: 75,  end: 90  },
  { phase: 'morphing'as CubeGeomPhase, start: 90,  end: 120 },
  { phase: 'sphere'  as CubeGeomPhase, start: 120, end: Infinity },
]

const CUBE_SIZE   = 20   // taille du cube intérieur (unités Three.js)
const SPHERE_RADIUS = 11 // rayon cible de la sphère

// ── Utilitaires géométriques ──────────────────────────────────────────────────

/**
 * Calcule les positions "sphère" correspondant à chaque vertex du cube.
 * On normalise le vecteur position puis on scale au rayon voulu.
 */
export function computeSpherePositions(
  boxPositions: Float32Array,
  radius: number,
): Float32Array {
  const sphere = new Float32Array(boxPositions.length)
  for (let i = 0; i < boxPositions.length; i += 3) {
    const x = boxPositions[i]
    const y = boxPositions[i + 1]
    const z = boxPositions[i + 2]
    const len = Math.sqrt(x * x + y * y + z * z)
    if (len > 0.0001) {
      sphere[i]     = (x / len) * radius
      sphere[i + 1] = (y / len) * radius
      sphere[i + 2] = (z / len) * radius
    } else {
      sphere[i] = sphere[i + 1] = sphere[i + 2] = 0
    }
  }
  return sphere
}

/**
 * Crée un BoxGeometry avec les groupes de matériaux corrects (6 faces).
 */
export function createCubeGeometry(segments: number): THREE.BoxGeometry {
  return new THREE.BoxGeometry(
    CUBE_SIZE, CUBE_SIZE, CUBE_SIZE,
    segments, segments, segments,
  )
}

// ── Types retournés par le hook ───────────────────────────────────────────────
export interface CubeMorphResult {
  /** Phase courante */
  phase: CubeGeomPhase
  /** Nombre de subdivisions par face */
  segments: number
  /** Progression du morph 0→1 (pertinent en phase 'morphing') */
  morphProgress: number
  /** true quand l'exploration libre est activée */
  isExploring: boolean
  /** Réinitialiser l'expérience */
  reset: () => void
}

// ── Hook principal ────────────────────────────────────────────────────────────
export function useCubeMorph(
  meshRef: React.RefObject<THREE.Mesh>,
  isActive: boolean,
): CubeMorphResult {
  const [phase, setPhase]         = useState<CubeGeomPhase>('cube-1')
  const [segments, setSegments]   = useState(1)
  const [isExploring, setIsExploring] = useState(false)

  // Refs internes (pas de re-render à chaque frame)
  const startTimeRef       = useRef<number | null>(null)
  const currentPhaseRef    = useRef<CubeGeomPhase>('cube-1')
  const currentSegsRef     = useRef(1)
  const morphProgressRef   = useRef(0)
  const basePositionsRef   = useRef<Float32Array | null>(null)
  const spherePositionsRef = useRef<Float32Array | null>(null)

  // ── Reset ─────────────────────────────────────────────────────────────────
  const reset = useCallback(() => {
    startTimeRef.current     = null
    currentPhaseRef.current  = 'cube-1'
    currentSegsRef.current   = 1
    morphProgressRef.current = 0
    setPhase('cube-1')
    setSegments(1)
    setIsExploring(false)

    if (meshRef.current) {
      meshRef.current.geometry.dispose()
      meshRef.current.geometry = createCubeGeometry(1)
    }
  }, [meshRef])

  // ── Frame loop ────────────────────────────────────────────────────────────
  useFrame((state) => {
    if (!isActive || !meshRef.current) return

    // Démarrer le timer
    if (startTimeRef.current === null) {
      startTimeRef.current = state.clock.elapsedTime
    }
    const elapsed = state.clock.elapsedTime - startTimeRef.current

    // ── Déterminer la phase courante ────────────────────────────────────────
    let targetPhase: CubeGeomPhase = 'cube-1'
    for (const { phase: p, start, end } of PHASE_TIMES) {
      if (elapsed >= start && elapsed < end) { targetPhase = p; break }
    }
    if (elapsed >= 120) targetPhase = 'sphere'

    // ── Changement de segments → rebuild géométrie ─────────────────────────
    const targetSegs = PHASE_SEGMENTS[targetPhase]
    if (targetSegs !== currentSegsRef.current) {
      currentSegsRef.current = targetSegs

      // Dispose + rebuild
      const oldGeo = meshRef.current.geometry
      const newGeo = createCubeGeometry(targetSegs)
      meshRef.current.geometry = newGeo
      oldGeo.dispose()

      // Sauvegarder les positions de base pour le morph
      basePositionsRef.current   = new Float32Array(newGeo.attributes.position.array)
      spherePositionsRef.current = computeSpherePositions(basePositionsRef.current, SPHERE_RADIUS)

      setSegments(targetSegs)
    }

    // ── Initialiser les positions de référence si nécessaire ───────────────
    if (!basePositionsRef.current) {
      const arr = meshRef.current.geometry.attributes.position.array as Float32Array
      basePositionsRef.current   = new Float32Array(arr)
      spherePositionsRef.current = computeSpherePositions(basePositionsRef.current, SPHERE_RADIUS)
    }

    // ── Animation de morphing (phase morphing) ─────────────────────────────
    if (
      targetPhase === 'morphing' &&
      basePositionsRef.current &&
      spherePositionsRef.current
    ) {
      const rawT = (elapsed - 90) / 30          // 0→1 sur 30 secondes
      const t    = Math.max(0, Math.min(1, rawT))

      // easeInOutCubic pour un morphing fluide
      const eased = t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2

      morphProgressRef.current = eased

      const positions = meshRef.current.geometry.attributes.position
      const arr   = positions.array as Float32Array
      const base  = basePositionsRef.current
      const sph   = spherePositionsRef.current

      for (let i = 0; i < arr.length; i++) {
        arr[i] = base[i] + (sph[i] - base[i]) * eased
      }

      positions.needsUpdate = true
      meshRef.current.geometry.computeVertexNormals()
    }

    // ── Changement de phase React ──────────────────────────────────────────
    if (targetPhase !== currentPhaseRef.current) {
      currentPhaseRef.current = targetPhase
      setPhase(targetPhase)

      if (targetPhase === 'sphere') {
        setIsExploring(true)
      }
    }
  })

  return {
    phase,
    segments,
    morphProgress: morphProgressRef.current,
    isExploring,
    reset,
  }
}
