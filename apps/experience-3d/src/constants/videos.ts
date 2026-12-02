import type { ModeVideoMap, CubeFaceConfig } from '../types'

// ── Catalogue vidéos par mode ─────────────────────────────────────────────────
// Placer les fichiers dans /public/videos/<key>.mp4
// Les couleurs de fallback s'affichent si la vidéo est absente.

export const VIDEO_MAP: ModeVideoMap = {
  reunion: {
    'ocean-aerial': {
      key: 'ocean-aerial',
      src: '/videos/reunion/ocean-aerial.mp4',
      label: 'Océan Indien vue aérienne',
      fallbackColor: '#0ea5e9',
    },
    'piton-eruption': {
      key: 'piton-eruption',
      src: '/videos/reunion/piton-eruption.mp4',
      label: 'Piton de la Fournaise – Éruption',
      fallbackColor: '#f97316',
    },
    'reunion-landscapes': {
      key: 'reunion-landscapes',
      src: '/videos/reunion/reunion-landscapes.mp4',
      label: 'Paysages La Réunion',
      fallbackColor: '#22c55e',
    },
    'paris-landscapes': {
      key: 'paris-landscapes',
      src: '/videos/reunion/paris-landscapes.mp4',
      label: 'Paris depuis La Réunion → switch mode',
      fallbackColor: '#8b5cf6',
    },
    'bureau-projects': {
      key: 'bureau-projects',
      src: '/videos/reunion/bureau-projects.mp4',
      label: 'Bureau & Projets',
      fallbackColor: '#0f172a',
    },
    'earth-space-orbit': {
      key: 'earth-space-orbit',
      src: '/videos/reunion/earth-space-orbit.mp4',
      label: 'Terre depuis l\'orbite',
      fallbackColor: '#1e3a5f',
    },
  },
  paris: {
    'paris-interieur': {
      key: 'paris-interieur',
      src: '/videos/paris/paris-interieur.mp4',
      label: 'Paris – Intérieur élégant',
      fallbackColor: '#78350f',
    },
    'paris-tech-inge': {
      key: 'paris-tech-inge',
      src: '/videos/paris/paris-tech-inge.mp4',
      label: 'Co-working & Code – Ingénieur Paris',
      fallbackColor: '#1e293b',
    },
    'paris-nature': {
      key: 'paris-nature',
      src: '/videos/paris/paris-nature.mp4',
      label: 'Parcs et jardins parisiens',
      fallbackColor: '#166534',
    },
    'paris-aerial-defense': {
      key: 'paris-aerial-defense',
      src: '/videos/paris/paris-aerial-defense.mp4',
      label: 'Vue aérienne – La Défense → Arc de Triomphe',
      fallbackColor: '#1e40af',
    },
    'paris-aeronautique': {
      key: 'paris-aeronautique',
      src: '/videos/paris/paris-aeronautique.mp4',
      label: 'Ciel & Aéronautique',
      fallbackColor: '#0c4a6e',
    },
    'voyage-reunion-paris': {
      key: 'voyage-reunion-paris',
      src: '/videos/paris/voyage-reunion-paris.mp4',
      label: 'Voyage La Réunion → Paris → Espace',
      fallbackColor: '#4c1d95',
    },
  },
}

// ── Configuration faces cube par mode ────────────────────────────────────────
// BoxGeometry indices : 0=+X 1=-X 2=+Y(haut) 3=-Y(bas) 4=+Z 5=-Z

export const CUBE_FACES_REUNION: CubeFaceConfig[] = [
  { index: 0, videoKey: 'ocean-aerial',     label: 'Océan' },
  { index: 1, videoKey: 'piton-eruption',   label: 'Volcan' },
  { index: 2, videoKey: 'earth-space-orbit',label: 'Orbite',  /* plafond */ },
  { index: 3, videoKey: 'bureau-projects',  label: 'Projets'  /* sol    */ },
  { index: 4, videoKey: 'reunion-landscapes',label: 'Paysages' },
  { index: 5, videoKey: 'paris-landscapes', label: '→ Paris', switchMode: 'paris' },
]

export const CUBE_FACES_PARIS: CubeFaceConfig[] = [
  { index: 0, videoKey: 'paris-interieur',    label: 'Intérieur' },
  { index: 1, videoKey: 'paris-tech-inge',    label: 'Tech/Code' },
  { index: 2, videoKey: 'paris-aeronautique', label: 'Ciel'  /* plafond */ },
  { index: 3, videoKey: 'paris-nature',       label: 'Nature' /* sol    */ },
  { index: 4, videoKey: 'paris-aerial-defense',label:'La Défense' },
  { index: 5, videoKey: 'voyage-reunion-paris',label:'→ Réunion', switchMode: 'reunion' },
]

// ── Textes du site pour la sphère pointilliste ───────────────────────────────
export const SITE_WORDS = [
  'J3DS','Digital','Solutions','Jean','Dimitri','DAMOUR',
  'Fullstack','Symfony','React','TypeScript','WordPress',
  'La Réunion','Paris','Innovation','Premium','Immersif',
  'Three.js','WebGL','3D','Cinématographique','Expérience',
  'Performance','Sécurité','API','REST','JWT','Docker',
  'Tailwind','Framer Motion','Animation','Interface','UX',
  'Développeur','Agence','Digitale','Création','Design',
  'Application','Mobile','Web','Backend','Frontend',
  'Volcan','Océan','Tropique','Technologie','Code',
  'Architecture','Modulaire','Maintenable','Propre','Clean',
  'React Three Fiber','Drei','GSAP','Vite','MySQL',
  'Déploiement','Vercel','VPS','SSH','Linux','Nginx',
  'Portfolio','Vitrine','E-commerce','SaaS','Dashboard',
  'Créativité','Excellence','Qualité','Unique','Premium',
]
