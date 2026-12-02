# J3DS Digital Solutions — Architecture Bi-Portfolio

## 🏗 Structure globale

```
j3ds.fr/            ← Portfolio Standard (Projet 1 — React + Symfony)
     │
     └── [Bouton "Entrer dans l'Univers 3D →"]
                │
                ▼
experience.j3ds.fr/ ← Portfolio Luxe 3D (Projet 2 — Three.js)
     ├── /           Gateway : choix Réunion | Paris
     ├── /home       Page d'accueil luxe (style Rolex/Maya Abdel)
     └── /cube       Expérience cube immersive
```

---

## 📦 Installation

### Projet 1 — Portfolio Standard

```bash
cd apps/portfolio/frontend
npm install && npm run dev          # React → localhost:3000

cd apps/portfolio/backend
composer install
php bin/console doctrine:migrations:migrate
php bin/console lexik:jwt:generate-keypair
symfony server:start                # Symfony → localhost:8000
```

### Projet 2 — Expérience Luxe 3D

```bash
cd apps/experience-3d
npm install && npm run dev          # → localhost:3001
```

### Variables d'environnement

```bash
# apps/portfolio/frontend/.env
VITE_API_URL=http://localhost:8000
VITE_LUXURY_URL=http://localhost:3001    # ou https://experience.j3ds.fr

# apps/experience-3d/.env
VITE_PORTFOLIO_URL=http://localhost:3000  # ou https://j3ds.fr
```

---

## 🎬 Vidéos à fournir

Placer dans `/apps/experience-3d/public/videos/` :

### Mode Réunion
| Fichier | Contenu suggéré | Durée |
|---------|-----------------|-------|
| `reunion/ocean-aerial.mp4` | Vue drone océan Indien, lagon, côtes | 30-60s |
| `reunion/piton-eruption.mp4` | Coulées de lave, éruption Piton Fournaise | 30-60s |
| `reunion/reunion-landscapes.mp4` | Cirques, forêts, cascades, route du volcan | 30-60s |
| `reunion/paris-landscapes.mp4` | Transition La Réunion → Paris | 20-30s |
| `reunion/bureau-projects.mp4` | Setup PC, code à l'écran, bureau minimaliste | 20-30s |
| `reunion/earth-space-orbit.mp4` | Vue satellite Terre, nuages, espace | 30-60s |

### Mode Paris
| Fichier | Contenu suggéré | Durée |
|---------|-----------------|-------|
| `paris/paris-interieur.mp4` | Appartement haussmannien, café parisien élégant | 20-30s |
| `paris/paris-tech-inge.mp4` | Co-working, MacBook, lignes de code, grande fenêtre | 20-30s |
| `paris/paris-nature.mp4` | Jardin du Luxembourg, Tuileries, parcs | 20-30s |
| `paris/paris-aerial-defense.mp4` | Drone La Défense → Arc de Triomphe → Champs | 30-60s |
| `paris/paris-aeronautique.mp4` | Ciel parisien depuis avion, nuages, coucher soleil | 20-30s |
| `paris/voyage-reunion-paris.mp4` | Montée depuis île → espace → redescente Paris | 60s |

**Format recommandé :** H.264 MP4, 1920×1080, 30fps, < 20Mo/vidéo

**Sources gratuites :** Pexels.com/videos, Pixabay, Coverr.co

---

## 🚀 Déploiement

### Projet 1 → Vercel (standard)
```bash
vercel --cwd apps/portfolio/frontend
# Variable : VITE_LUXURY_URL=https://experience.j3ds.fr
```

### Projet 2 → Vercel (luxe 3D)
```bash
vercel --cwd apps/experience-3d
# Variable : VITE_PORTFOLIO_URL=https://j3ds.fr
```

### Backend Symfony → VPS / o2switch
```bash
# (voir README du projet initial)
```

---

## 🔗 Lien depuis le portfolio standard

Dans `/apps/portfolio/frontend/src/pages/Home.jsx`, ajouter après les CTAs :

```jsx
import LuxuryEntryButton from 'path/to/LuxuryEntryButton'

// Dans le JSX :
<LuxuryEntryButton />
```

---

## 🎨 Comparaison des deux expériences

| | Portfolio Standard | Expérience Luxe |
|---|---|---|
| **Accès** | j3ds.fr | experience.j3ds.fr |
| **Style** | Professionnel premium | Rolex · Maya Abdel · IWC |
| **Navigation** | Pages classiques | Gateway → Cube 3D |
| **Technologie** | React + Tailwind | Three.js + GLSL |
| **Contenu** | Projets + Services + Contact | Immersion narrative |
| **Poids** | ~500Ko | ~15Mo (vidéos) |
| **Public** | Recruteurs / PME | Grands comptes / Agences |
| **Backend** | Partagé (Symfony 7) | API commune |

---

## 📐 Qualité du code 3D

- TypeScript strict
- Architecture modulaire (context / hooks / components)
- `useCubeMorph` : logique de morphing isolée, testable
- VideoTextures : cleanup automatique sur démontage
- Lazy loading de tous les composants WebGL
- Fallback couleur si vidéo absente
- 60fps ciblé (useFrame optimisé, pas de state inutile)
