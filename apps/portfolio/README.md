# J3DS Digital Solutions — Portfolio Fullstack

> React 18 + Vite + Tailwind · Symfony 7 + JWT + Mailer · MySQL  
> Palette : Bleu nuit (#080E1A) · Doré (#C9A84C) · Gris ardoise · Blanc crème

---

## Architecture

```
portfolio/
├── frontend/          # React 18 + Vite + Tailwind CSS + Framer Motion
└── backend/           # Symfony 7 + JWT + Doctrine ORM + Mailer + MySQL
```

---

## Prérequis

| Outil | Version |
|-------|---------|
| PHP | 8.2+ |
| Composer | 2.x |
| Node.js | 18+ |
| MySQL | 8.0+ |
| Symfony CLI | dernière |
| OpenSSL | (JWT keypair) |

---

## Installation locale — Backend

```bash
cd backend

# 1. Dépendances
composer install

# 2. Variables d'environnement
cp .env .env.local
```

Éditez `.env.local` :
```dotenv
APP_SECRET=GENEREZ_UNE_CHAINE_32_CHARS_ALEATOIRE
DATABASE_URL="mysql://root:VOTRE_MDP@127.0.0.1:3306/portfolio_j3ds?serverVersion=8.0&charset=utf8mb4"
JWT_PASSPHRASE=VOTRE_PASSPHRASE_SECRETE

# Mailer (dev : Mailhog sur localhost:1025)
# Prod Gmail : smtp://you@gmail.com:APP_PASSWORD@smtp.gmail.com:587
MAILER_DSN=smtp://localhost:1025
ADMIN_EMAIL=contact@j3ds.fr

# CORS prod (remplacer par votre domaine Vercel)
CORS_ALLOW_ORIGIN='^https?://(localhost|127\.0\.0\.1)(:[0-9]+)?$'
```

```bash
# 3. Base de données
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate --no-interaction

# 4. Clés JWT
mkdir -p config/jwt
php bin/console lexik:jwt:generate-keypair

# 5. Dossier uploads
mkdir -p public/uploads
chmod 775 public/uploads

# 6. Démarrer
symfony server:start
# ou : php -S localhost:8000 -t public/
```

> Backend disponible sur **http://localhost:8000**

---

## Installation locale — Frontend

```bash
cd frontend

npm install

# Configurer l'URL de l'API
cp .env.example .env
# VITE_API_URL=http://localhost:8000

npm run dev
```

> Frontend disponible sur **http://localhost:3000**

---

## Mailer (formulaire de contact)

En développement, utilisez **Mailhog** (emails interceptés dans le navigateur) :

```bash
# macOS
brew install mailhog && mailhog

# Linux / Docker
docker run -d -p 1025:1025 -p 8025:8025 mailhog/mailhog
```

Ouvrir **http://localhost:8025** pour voir les emails.

En production, remplacez `MAILER_DSN` :
```dotenv
# Gmail (activer "App password" dans le compte Google)
MAILER_DSN=smtp://vous@gmail.com:APP_PASSWORD@smtp.gmail.com:587

# Mailgun
MAILER_DSN=smtp://postmaster@mg.votredomaine.com:MAILGUN_KEY@smtp.mailgun.org:587

# SMTP o2switch
MAILER_DSN=smtp://user:password@mail.votredomaine.com:587
```

---

## Rôles utilisateurs

| Rôle | Accès |
|------|-------|
| `ROLE_ADMIN` | Dashboard complet — créer/supprimer projets, services, upload, gérer utilisateurs |
| `ROLE_USER` | Consultation du portfolio public uniquement |

**Premier compte créé = Admin automatiquement.**  
Les comptes suivants = `ROLE_USER` par défaut.

```bash
# Promouvoir un user en admin (par API)
curl -X POST http://localhost:8000/api/admin/promote/2 \
  -H "Authorization: Bearer VOTRE_TOKEN_ADMIN"

# Rétrograder un admin en user
curl -X POST http://localhost:8000/api/admin/demote/2 \
  -H "Authorization: Bearer VOTRE_TOKEN_ADMIN"
```

---

## API Endpoints

| Méthode | Route | Auth | Description |
|---------|-------|------|-------------|
| POST | `/api/register` | Public | Créer un compte |
| POST | `/api/login_check` | Public | Login → JWT |
| GET | `/api/me` | JWT | Profil connecté |
| POST | `/api/contact` | Public | Envoyer un message |
| GET | `/api/projects` | Public | Liste projets |
| POST | `/api/projects` | Admin | Créer projet |
| PUT | `/api/projects/{id}` | Admin | Modifier projet |
| DELETE | `/api/projects/{id}` | Admin | Supprimer projet |
| GET | `/api/services` | Public | Liste services |
| POST | `/api/services` | Admin | Créer service |
| DELETE | `/api/services/{id}` | Admin | Supprimer service |
| POST | `/api/upload` | Admin | Upload image/PDF |
| GET | `/api/admin/users` | Admin | Liste utilisateurs |
| POST | `/api/admin/promote/{id}` | Admin | Promouvoir admin |
| POST | `/api/admin/demote/{id}` | Admin | Rétrograder user |

---

## Déploiement Frontend → Vercel

```bash
cd frontend

# Build
npm run build

# CLI Vercel
npm i -g vercel
vercel

# Variable d'environnement sur Vercel Dashboard :
# VITE_API_URL = https://api.votredomaine.com
```

Ou connectez le repo GitHub sur **vercel.com** pour le déploiement automatique.

---

## Déploiement Backend → VPS Ubuntu

```bash
# Sur le serveur
sudo apt install -y php8.2 php8.2-fpm php8.2-mysql php8.2-xml \
  php8.2-mbstring php8.2-curl php8.2-intl php8.2-zip nginx openssl

cd /var/www
git clone https://github.com/JD-Dimitri/j3ds-digital-solutions.git j3ds
cd j3ds/apps/portfolio/backend

composer install --no-dev --optimize-autoloader
cp .env .env.local   # configurer APP_ENV=prod, DB, JWT, MAILER_DSN

php bin/console lexik:jwt:generate-keypair --env=prod
php bin/console doctrine:migrations:migrate --no-interaction --env=prod
php bin/console cache:warmup --env=prod

chown -R www-data:www-data var/ public/uploads/
chmod -R 775 var/ public/uploads/

# Nginx
cp nginx.conf /etc/nginx/sites-available/portfolio-api
ln -s /etc/nginx/sites-available/portfolio-api /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx

# SSL
certbot --nginx -d api.votredomaine.com
```

---

## Déploiement Backend → o2switch

```bash
# Via SSH o2switch (inclus dans l'hébergement)
cd ~/public_html/api

git clone https://github.com/JD-Dimitri/j3ds-digital-solutions.git ~/j3ds
cd ~/j3ds/apps/portfolio/backend   # dossier à servir : public/
composer install --no-dev

# Créer la DB via cPanel, configurer .env.local
php bin/console lexik:jwt:generate-keypair
php bin/console doctrine:migrations:migrate
```

---

## Git

Ce projet vit dans le dépôt du PORTFOLIO J3DS : `JD-Dimitri/j3ds-digital-solutions`
(dossier `apps/portfolio`). Chaque autre projet J3DS possède son propre dépôt ;
le portfolio les regroupe et les présente. Aucun `git init` n'est nécessaire.

---

## Commandes utiles

```bash
# Backend
php bin/console cache:clear
php bin/console doctrine:migrations:migrate
php bin/console lexik:jwt:generate-keypair   # régénérer JWT
php bin/console debug:router                 # lister toutes les routes

# Frontend
npm run dev       # développement
npm run build     # production
npm run preview   # tester le build
```

---

## Checklist sécurité production

- [ ] `APP_SECRET` — 32 chars aléatoires uniques
- [ ] `JWT_PASSPHRASE` — passphrase forte
- [ ] `APP_ENV=prod`
- [ ] HTTPS + certificat SSL valide
- [ ] `CORS_ALLOW_ORIGIN` — domaine Vercel exact
- [ ] `MAILER_DSN` — SMTP de production configuré
- [ ] Backups automatiques MySQL
- [ ] Permissions `public/uploads/` à 775
- [ ] `.env.local` non versionné (`.gitignore`)
