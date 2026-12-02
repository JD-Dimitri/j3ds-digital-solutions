# J3DS Digital Solutions — Portfolio

Dépôt du **PORTFOLIO J3DS** (J3DS Digital Solutions, Jean Dimitri DAMOUR).
Chaque projet J3DS possède son propre dépôt ; ce portfolio les regroupe et les présente.

## Vocation

Le portfolio est publié sur **www.j3ds.fr**. Il regroupe et présente les réalisations J3DS, chacune
hébergée dans son propre dépôt :

- Sites : www.mayalabdel.com · www.mon-plombier.fr · www.diditime.fr · www.jeuxcomplets.fr
- Projets : GPV, DocsMaker, et les suivants.

## Contenu

| Dossier | Contenu | Technologies |
| --- | --- | --- |
| `apps/portfolio/` | Portfolio fullstack administrable (frontend + API) | React, Vite, Tailwind, Framer Motion · Symfony 7, JWT, Doctrine, MySQL |
| `apps/experience-3d/` | Version luxe immersive (cube vidéo, bascule Réunion ↔ Paris) | React, TypeScript, Three.js / R3F |
| `apps/portfolio/frontend/public/experience.html` | Landing luxe « Expérience 3D » (un seul fichier, formulaire de contact) | HTML, CSS, JS |
| `apps/portfolio/frontend/public/cube.html` | Cube vidéo immersif public (vidéos chargées depuis l'API, son, verrouillage) | HTML + Three.js r128 intégré |
| `assets/videos/` | Vidéos locales (non versionnées, voir `.gitignore`) | mp4 |
| `BILAN_BASCULE_HORS_LIMITE.md` | Document de passation entre assistants | — |
| `DEPLOIEMENT_O2SWITCH.md` | Guide de mise en ligne sur O2switch (à valider avant usage) | — |

## Démarrer

```bash
# Portfolio — frontend (http://localhost:3000)
cd apps/portfolio/frontend && npm install && npm run dev

# Portfolio — API (http://localhost:8000)
cd apps/portfolio/backend
composer install
php bin/console doctrine:migrations:migrate
php bin/console lexik:jwt:generate-keypair
symfony server:start

# Expérience 3D (http://localhost:3001)
cd apps/experience-3d && npm install && npm run dev
```

## Administration (`/admin`)

Les procédures de modification passent par `/admin` (réservé à ROLE_ADMIN) : projets, services, fichiers
et **vidéos du cube 3D** (6 faces × 2 éditions Réunion/Paris). Le cube public (`/cube.html`) ne propose aucun
sélecteur de fichiers : il charge les vidéos envoyées depuis `/admin` (`GET /api/cube-videos`).

Atelier hors ligne : ouvrir `cube.html?setup=1` pour choisir des vidéos locales sans serveur.

## Pages

| Adresse | Rôle |
| --- | --- |
| `/` | Accueil premium + bascule Standard ⇄ Expérience 3D |
| `/contact` | Formulaire de contact (API `POST /api/contact`) |
| `/experience.html` | Édition immersive (landing luxe, formulaire de contact intégré) |
| `/cube.html` | Cube vidéo plein écran |
| `/admin` | Administration (anciennement `/dashboard`, redirigé) |

## Règles de travail

Voir `AGENTS.md` : synchronisation GitHub, aucun commit/push sans autorisation,
aucun secret versionné, passation via `BILAN_BASCULE_HORS_LIMITE.md`.
