/**
 * CubeInterior.tsx — LA FONCTIONNALITÉ CENTRALE de J3DS
 *
 * L'utilisateur est DANS un grand cube (taille 20).
 * Chaque face affiche une vidéo (ou couleur fallback).
 * La géométrie évolue progressivement :
 *   cube (1 seg) → subdivision (2/4/8/16 seg) → morph vers sphère
 *
 * Séquence de visite :
 *   0–120 s : Tour narratif avec caméra guidée
 *   120 s+  : Exploration libre (OrbitControls)
 */

import { useRef, useEffect, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Text } from '@react-three/drei'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'
import { useMode } from '../../context/ModeContext'
import { useCubeMorph, createCubeGeometry } from '../../hooks/useCubeMorph'
import type { CubeGeomPhase } from '../../types'

// ── Création des textures vidéo ────────────────────────────────────────────
function createVideoTexture(src: string, fallbackColor: string): THREE.VideoTexture | THREE.Texture {
  const video = document.createElement('video')
  video.src = src
  video.loop    = true
  video.muted   = true
  video.playsInline = true
  video.crossOrigin = 'anonymous'
  video.play().catch(() => {}) // pas de throw si autoplay bloqué

  const texture = new THREE.VideoTexture(video)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter  = THREE.LinearFilter
  texture.magFilter  = THREE.LinearFilter

  // Fallback : si la vidéo ne charge pas, la texture restera noire
  // (on gère ça dans CubeMesh via une couleur de fond)
  return texture
}

// ── CubeMesh : le mesh central avec 6 matériaux ────────────────────────────
interface CubeMeshProps {
  isActive: boolean
  onFaceClick: (faceIndex: number) => void
  phase: CubeGeomPhase
}

function CubeMesh({ isActive, onFaceClick, phase }: CubeMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const { cubeFaces, videos } = useMode()

  // ── Textures vidéo (créées une fois, rechargées si mode change) ──────────
  const textures = useMemo(() => {
    return cubeFaces.map(face => {
      const vid = videos[face.videoKey]
      if (!vid) return null
      return createVideoTexture(vid.src, vid.fallbackColor)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cubeFaces, videos])

  // Cleanup textures sur démontage ou changement de mode
  useEffect(() => {
    return () => { textures.forEach(t => t?.dispose()) }
  }, [textures])

  // ── Morph hook ────────────────────────────────────────────────────────────
  const { morphProgress, isExploring } = useCubeMorph(meshRef, isActive)

  // ── Initialisation de la géométrie ────────────────────────────────────────
  useEffect(() => {
    if (!meshRef.current) return
    meshRef.current.geometry = createCubeGeometry(1)
  }, [])

  // ── Rotation très légère de l'ensemble (pendant exploration libre) ────────
  useFrame((_, delta) => {
    if (!meshRef.current || !isExploring) return
    meshRef.current.rotation.y += delta * 0.008
  })

  return (
    <mesh
      ref={meshRef}
      onClick={e => {
        e.stopPropagation()
        const faceIdx = Math.floor((e.faceIndex ?? 0) / 2)
        onFaceClick(faceIdx)
      }}
    >
      {/* 6 matériaux — un par face (BackSide : textures regardent vers l'intérieur) */}
      {cubeFaces.map((face, i) => {
        const vid = videos[face.videoKey]
        const tex = textures[i]
        return (
          <meshBasicMaterial
            key={`${face.videoKey}-${i}`}
            attach={`material-${face.index}`}
            map={tex ?? undefined}
            color={tex ? undefined : vid?.fallbackColor ?? '#1a1a2e'}
            side={THREE.BackSide}
          />
        )
      })}
    </mesh>
  )
}

// ── Caméra guidée (narratif 2 min) ────────────────────────────────────────────
interface CameraAnimProps {
  isActive: boolean
  isExploring: boolean
}

/**
 * Keyframes caméra : (temps en secondes, direction de regard)
 * La caméra reste à l'origine (0,0,0) — seule la direction change.
 */
const CAM_KEYFRAMES: { t: number; lookAt: THREE.Vector3 }[] = [
  { t: 0,   lookAt: new THREE.Vector3(0, 1, 0) },    // haut  — orbite/espace
  { t: 20,  lookAt: new THREE.Vector3(0, 0, -1) },   // avant — volcans
  { t: 40,  lookAt: new THREE.Vector3(-1, 0, 0) },   // gauche — océan
  { t: 60,  lookAt: new THREE.Vector3(0, -0.3, 1) }, // légèrement bas-derrière — projets
  { t: 80,  lookAt: new THREE.Vector3(1, 0.3, 0) },  // droite-haut — paysages
  { t: 100, lookAt: new THREE.Vector3(0, 0.5, -0.5)},// diagonal haut
  { t: 115, lookAt: new THREE.Vector3(0, 1, 0) },    // retour haut — espace
]

function CameraGuide({ isActive, isExploring }: CameraAnimProps) {
  const { camera } = useThree()
  const startRef    = useRef<number | null>(null)
  const currentLook = useRef(new THREE.Vector3(0, 1, 0))
  const targetLook  = useRef(new THREE.Vector3(0, 1, 0))

  useFrame((state) => {
    if (!isActive || isExploring) return
    if (startRef.current === null) startRef.current = state.clock.elapsedTime
    const t = state.clock.elapsedTime - startRef.current

    // Trouver le keyframe courant et suivant
    let from = CAM_KEYFRAMES[0]
    let to   = CAM_KEYFRAMES[1]
    for (let i = 0; i < CAM_KEYFRAMES.length - 1; i++) {
      if (t >= CAM_KEYFRAMES[i].t && t < CAM_KEYFRAMES[i + 1].t) {
        from = CAM_KEYFRAMES[i]
        to   = CAM_KEYFRAMES[i + 1]
        break
      }
    }

    // Progression locale [0,1] dans ce segment
    const segDuration = to.t - from.t
    const localT      = segDuration > 0 ? (t - from.t) / segDuration : 1
    // Smooth step (cubic)
    const eased = localT < 0.5
      ? 2 * localT * localT
      : 1 - Math.pow(-2 * localT + 2, 2) / 2

    // Interpoler la direction de regard
    targetLook.current.lerpVectors(from.lookAt, to.lookAt, eased)

    // Slerp doux vers la cible (la caméra ne se déplace pas, elle tourne)
    currentLook.current.lerp(targetLook.current, 0.03)

    camera.lookAt(
      currentLook.current.x * 100,
      currentLook.current.y * 100,
      currentLook.current.z * 100,
    )
  })

  return null
}

// ── Wireframe overlay (subdivision visible) ────────────────────────────────
function SubdivisionWireframe({ visible, segments }: { visible: boolean; segments: number }) {
  const geoRef = useRef<THREE.BoxGeometry | null>(null)

  useEffect(() => {
    geoRef.current = new THREE.BoxGeometry(20, 20, 20, segments, segments, segments)
    return () => { geoRef.current?.dispose() }
  }, [segments])

  if (!visible || !geoRef.current) return null

  return (
    <lineSegments>
      <edgesGeometry args={[geoRef.current]} />
      <lineBasicMaterial color="#C9A84C" transparent opacity={0.12} />
    </lineSegments>
  )
}

// ── HUD overlay (interface 2D sur le canvas) ───────────────────────────────
interface HUDProps {
  phase: CubeGeomPhase
  morphProgress: number
  isExploring: boolean
  elapsed: number
  onExit: () => void
}

function HUD({ phase, morphProgress, isExploring, elapsed, onExit }: HUDProps) {
  const phaseLabels: Record<CubeGeomPhase, string> = {
    'cube-1':  '[ Structure initiale · 1 subdiv/face ]',
    'cube-2':  '[ Subdivision niveau 2 · 48 faces ]',
    'cube-4':  '[ Subdivision niveau 3 · 192 faces ]',
    'cube-8':  '[ Subdivision niveau 4 · 768 faces ]',
    'cube-16': '[ Subdivision niveau 5 · 3072 faces ]',
    'morphing':'[ Morphing cube → sphère · ' + Math.round(morphProgress * 100) + '% ]',
    'sphere':  '[ Sphère · Exploration libre ]',
  }

  const remaining = Math.max(0, 120 - elapsed)

  return (
    <div className="pointer-events-none select-none">
      {/* Label phase — coin haut gauche */}
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 left-6 lux-label"
          style={{ color: 'rgba(201,168,76,0.6)' }}
        >
          {phaseLabels[phase]}
        </motion.div>
      </AnimatePresence>

      {/* Timer visite guidée — coin haut droit */}
      {!isExploring && (
        <div className="absolute top-6 right-6 lux-label text-right"
          style={{ color: 'rgba(138,155,184,0.4)' }}>
          <p>Visite guidée</p>
          <p style={{ color: 'rgba(201,168,76,0.5)', fontSize: '14px', fontWeight: 600 }}>
            {Math.floor(remaining / 60)}:{String(Math.floor(remaining % 60)).padStart(2, '0')}
          </p>
        </div>
      )}

      {/* Exploration libre — badge */}
      {isExploring && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-6 right-6 glass-gold px-4 py-2 rounded-xl"
        >
          <p className="lux-label" style={{ color: 'rgba(201,168,76,0.7)' }}>
            Exploration libre · 8 min
          </p>
        </motion.div>
      )}

      {/* Bouton exit — pointer-events actif */}
      <button
        onClick={onExit}
        className="pointer-events-auto absolute bottom-8 right-8 btn-lux-primary text-xs"
        style={{ letterSpacing: '0.18em' }}
      >
        <span>← Quitter l'expérience</span>
      </button>

      {/* Instructions — bas centre */}
      {isExploring && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 lux-label"
          style={{ color: 'rgba(138,155,184,0.3)' }}
        >
          Cliquer · Glisser · Molette pour explorer
        </motion.p>
      )}
    </div>
  )
}

// ── Composant principal ────────────────────────────────────────────────────
export interface CubeInteriorProps {
  isOpen: boolean
  onClose: () => void
}

export default function CubeInterior({ isOpen, onClose }: CubeInteriorProps) {
  const { mode, setMode, cubeFaces } = useMode()
  const [phase, setPhase]     = useState<CubeGeomPhase>('cube-1')
  const [morphProg, setMorphProg] = useState(0)
  const [exploring, setExploring] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const startRef = useRef<number | null>(null)

  // Réinitialiser quand on ouvre
  useEffect(() => {
    if (isOpen) {
      setPhase('cube-1')
      setMorphProg(0)
      setExploring(false)
      setElapsed(0)
      startRef.current = null
    }
  }, [isOpen])

  const handleFaceClick = (faceIndex: number) => {
    const face = cubeFaces[faceIndex]
    if (face?.switchMode) {
      setMode(face.switchMode)
    }
  }

  // Cet élément intérieur sert de "pont" entre le canvas R3F et le state React
  // La mise à jour du state depuis useCubeMorph est faite dans CubeMesh
  // Ici on écoute juste pour le HUD

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100]"
          style={{ background: '#08060D', cursor: 'none' }}
        >
          {/* ── Canvas Three.js ─────────────────────────────────────────── */}
          <Canvas
            camera={{ position: [0, 0, 0.001], near: 0.01, far: 1000 }}
            gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
            dpr={[1, 2]}
            style={{ position: 'absolute', inset: 0 }}
          >
            {/* Ambient minimal (meshBasicMaterial ne dépend pas de la lumière) */}
            <ambientLight intensity={0.1} />

            {/* Cube avec 6 faces vidéo */}
            <CubeMesh
              isActive={isOpen}
              onFaceClick={handleFaceClick}
              phase={phase}
            />

            {/* Wireframe de subdivision */}
            <SubdivisionWireframe
              visible={phase !== 'sphere' && phase !== 'morphing'}
              segments={
                phase === 'cube-1'  ? 1  :
                phase === 'cube-2'  ? 2  :
                phase === 'cube-4'  ? 4  :
                phase === 'cube-8'  ? 8  : 16
              }
            />

            {/* Caméra guidée */}
            <CameraGuide isActive={isOpen} isExploring={exploring} />

            {/* Contrôles libres après la visite */}
            {exploring && (
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                rotateSpeed={0.4}
                dampingFactor={0.08}
                enableDamping
              />
            )}
          </Canvas>

          {/* ── HUD 2D par-dessus le canvas ─────────────────────────────── */}
          <div className="absolute inset-0 pointer-events-none">
            <HUD
              phase={phase}
              morphProgress={morphProg}
              isExploring={exploring}
              elapsed={elapsed}
              onExit={onClose}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
