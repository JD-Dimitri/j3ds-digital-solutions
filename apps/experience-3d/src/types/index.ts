// ── Mode ──────────────────────────────────────────────────────────────────────
export type SiteMode = 'reunion' | 'paris'

// ── Cube ──────────────────────────────────────────────────────────────────────

/** Phases de progression de la géométrie cube → sphère */
export type CubeGeomPhase =
  | 'cube-1'    // BoxGeometry 1 segment/face (départ, très anguleux)
  | 'cube-2'    // 2 segments/face
  | 'cube-4'    // 4 segments/face
  | 'cube-8'    // 8 segments/face
  | 'cube-16'   // 16 segments/face (quasi-lisse)
  | 'morphing'  // interpolation positions cube → sphère
  | 'sphere'    // sphère complète

/** Phase de la visite narrative */
export type TourPhase =
  | 'loading'   // chargement des vidéos
  | 'intro'     // fondu d'entrée
  | 'guided'    // visite narrative (120 s)
  | 'free'      // exploration libre (480 s)
  | 'exit'      // fermeture modale

/** Face du cube (index matériau Three.js BoxGeometry) */
export type CubeFaceIndex = 0 | 1 | 2 | 3 | 4 | 5

export interface CubeFaceConfig {
  index: CubeFaceIndex
  videoKey: string
  label: string
  /** Si true, un clic sur cette face déclenche un switch de mode */
  switchMode?: SiteMode
}

// ── Vidéos ────────────────────────────────────────────────────────────────────

export interface VideoConfig {
  key: string
  src: string          // chemin relatif depuis /public/videos/
  label: string
  fallbackColor: string // couleur si vidéo absente
}

export interface ModeVideoMap {
  reunion: Record<string, VideoConfig>
  paris:   Record<string, VideoConfig>
}

// ── Logo ──────────────────────────────────────────────────────────────────────

export type LogoVariant = 'home' | 'small' | 'globe'

// ── Pointillisme ──────────────────────────────────────────────────────────────

export interface PointData {
  position: [number, number, number]
  word: string
  scale: number
}

// ── Projects ──────────────────────────────────────────────────────────────────

export interface Project {
  id:          string
  title:       string
  description: string
  tags:        string[]
  tech:        string[]
  region:      'reunion' | 'paris' | 'both'
  image:       string
  link?:       string
  github?:     string
  featured?:   boolean
}
