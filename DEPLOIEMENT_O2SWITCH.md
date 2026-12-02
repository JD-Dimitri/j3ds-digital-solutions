# Mise en ligne sur O2switch — guide (non validé)

Ce guide décrit une organisation proposée. **Rien n'a été déployé et aucune des étapes n'a été testée sur
O2switch** : les points marqués « à vérifier » dépendent de votre formule et de votre cPanel.

## Organisation proposée

| Adresse | Contenu | Dossier racine |
| --- | --- | --- |
| `https://j3ds.fr` (+ `www`) | Site React + `experience.html` + `cube.html` | contenu de `apps/portfolio/frontend/dist/` |
| `https://api.j3ds.fr` | API Symfony (contact, vidéos du cube, admin) | `apps/portfolio/backend/public/` |

Si vous préférez une autre adresse pour l'API, modifiez `API_BASE` dans `public/experience.html` et
`public/cube.html` (ou définissez `window.J3DS_API_URL`), `VITE_API_URL` pour le site React, et
`CORS_ALLOW_ORIGIN` dans le `.env.local` du serveur.

## Étapes

1. **cPanel** : créer le sous-domaine `api.j3ds.fr` avec pour racine `…/backend/public`; activer le SSL (AutoSSL).
2. **PHP** : choisir PHP 8.2 ou plus (sélecteur de version PHP) avec les extensions `intl`, `pdo_mysql`, `mbstring`,
   `ctype`, `iconv`. *À vérifier.*
3. **Limites d'envoi** (pour les vidéos, 150 Mo max par fichier) : `upload_max_filesize = 160M`,
   `post_max_size = 170M`, `max_execution_time = 300`, `memory_limit = 256M`. *À vérifier dans le sélecteur PHP.*
4. **Base MySQL** : créer la base et l'utilisateur dans cPanel.
5. **Fichier `.env.local`** sur le serveur (jamais dans Git) :
   ```
   APP_ENV=prod
   APP_SECRET=<chaîne aléatoire longue>
   DATABASE_URL="mysql://UTILISATEUR:MOT_DE_PASSE@localhost:3306/BASE?serverVersion=8.0&charset=utf8mb4"
   MAILER_DSN="smtp://contact%40j3ds.fr:MOT_DE_PASSE@mail.j3ds.fr:465"
   ADMIN_EMAIL=contact@j3ds.fr
   JWT_PASSPHRASE=<phrase secrète>
   CORS_ALLOW_ORIGIN='^https://(www\.)?j3ds\.fr$'
   ```
   Le serveur SMTP exact est affiché dans cPanel > Comptes de messagerie > Configuration manuelle. *À vérifier.*
6. **Installation** (terminal cPanel ou SSH) :
   ```bash
   composer install --no-dev --optimize-autoloader
   php bin/console lexik:jwt:generate-keypair
   php bin/console doctrine:migrations:migrate --no-interaction
   php bin/console cache:clear --env=prod
   ```
7. **Premier compte** : le tout premier compte créé via `/register` reçoit `ROLE_ADMIN`. Créez-le immédiatement
   (votre e-mail), puis testez `/admin`. Envisagez de fermer `/api/register` ensuite.
8. **Site** : `cd apps/portfolio/frontend && VITE_API_URL=https://api.j3ds.fr npm run build`, puis envoyer le contenu de
   `dist/` (y compris `.htaccess`) dans la racine de `j3ds.fr`.
9. **Vidéos** : se connecter, ouvrir `https://j3ds.fr/admin`, onglet « Vidéos 3D », ajouter les vidéos des six faces.
   Elles sont visibles sur `https://j3ds.fr/cube.html` dans la minute qui suit (cache de 60 s).

## Contrôles après mise en ligne

- `https://api.j3ds.fr/api/cube-videos` renvoie une liste JSON.
- Un message du formulaire de contact arrive à `contact@j3ds.fr` et l'expéditeur reçoit l'accusé de réception.
- Une vidéo s'affiche sur le cube (sinon : en-tête CORS des fichiers `.mp4`, fourni par `public/.htaccess`).
- `/admin` est refusé à un compte `ROLE_USER` et redirigé vers `/login` sans connexion.
