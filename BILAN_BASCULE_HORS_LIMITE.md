# BILAN_BASCULE_HORS_LIMITE — PORTFOLIO J3DS

Mis à jour le 02/12/2026 à 13h50 (Europe/Paris). Environnement : assistant IA cloud — statut ACTIF. REINIT. : non communiquée.

## Projet, dépôt, Git
- Projet : PORTFOLIO J3DS (J3DS Digital Solutions).
- Dépôt : `JD-Dimitri/j3ds-digital-solutions` (public). Branche : `main`. Dernier commit : **aucun** (dépôt distant vide au 02/12/2026).
- État Git : arborescence préparée localement, **non committée, non poussée** (pas d'autorisation permanente).
- Chaque projet J3DS a son propre dépôt ; le portfolio (futur www.j3ds.fr, domaine à acheter) regroupe et présente les projets.
- À présenter : www.mayalabdel.com, www.mon-plombier.fr, www.diditime.fr, www.jeuxcomplets.fr, GPV, DocsMaker, etc.
- Domaine cible : `j3ds.fr` — **NON ACHETÉ au 02/12/2026** (information de l'utilisateur). Le site n'est donc pas encore en ligne. Disponibilité à vérifier chez le registrar ; si le nom est pris, adapter CORS (`CORS_ALLOW_ORIGIN`), `API_BASE` et les adresses e-mail.
- Adresses supposées : `contact@j3ds.fr` (destinataire) et `noreply@j3ds.fr` (expéditeur) — à confirmer, et à créer une fois le domaine acheté.

## Fonctionnalités réalisées
| Livrable | Implémenté | Testé | Validé | Synchronisé | Déployé |
| --- | --- | --- | --- | --- | --- |
| `apps/portfolio` (React + Symfony) : accueil premium, bascule 3D, `/admin` (vidéos du cube), API `cube-videos` | Oui | Build frontend + parcours `/admin` en navigateur avec API simulée ; PHP : `php -l` seulement (backend jamais exécuté) | Non | Non | Non |
| `apps/experience-3d` (R3F) | Partiel | Build (voir CI/tests) | Non | Non | Non |
| `public/experience.html` (landing) : curseur masqué sur tactile, formulaire de contact | Oui | Navigateur mobile émulé + bureau, API simulée | Non | Non | Non |
| `public/cube.html` (cube) : mode public, vidéos chargées depuis l'API, plus de sélecteur de fichiers | Oui | Chrome, 6 vidéos servies par API simulée, cas vide et erreur API | En attente | Non | Non |

## Tests exécutés et CI
Voir la section « Vérifications » ci-dessous. Aucun workflow GitHub Actions n'existe tant que rien n'est poussé.

## Travaux restants
00. Valider le parcours `/admin` avec le vrai backend (jamais exécuté) : `composer install`, migration `Version20240102000000`, envoi d'une vraie vidéo.
0. Renseigner la section Projets du portfolio avec les sites et projets listés ci-dessus (titre, description, lien, visuel).
1. Fonction « 360° » (vidéo équirectangulaire sur sphère) dans le cube.
2. Subdivision 1→16 et morphing cube → sphère dans le cube autonome.
3. ~~Brancher le bouton 3D dans Home.jsx~~ : fait (bascule Standard ⇄ Expérience 3D, lien Navbar).
4. Fonctions Grok non codées : tablette 3D du hero, logo intelligent, portrait pointilliste, tunnel d'hyperespace, filtre Projets, `/dev`, pied de page volcanique, modes doux/immersif.
5. CORS durci (origines j3ds.fr + localhost) ; secrets (JWT, MAILER_DSN, base) à renseigner hors dépôt avant production.
6. Chiffres à confirmer : « 5 ans XP » (About, experience.html) et « 50+ projets » (experience.html) ne viennent pas de vous.
7. Sphère de mots verts (projet 3D antérieur) : à récupérer depuis le dépôt que vous allez créer.
8. Projets web et 3D : un dépôt par projet, puis intégration ici après réception des liens.

## Blocages et décisions attendues
- Autorisation de commit/push dans `j3ds-digital-solutions` (et accès en écriture pour la session).
- Confirmer que ce dépôt est bien celui du PORTFOLIO J3DS.
- Format de la vidéo 360° (équirectangulaire 2:1 ?) et mode d'accès (bouton de bascule ou entrée séparée).
- Durée de la visite guidée du cube : 70 s (actuelle) ou 25 s (ancienne) ?
- Hébergement O2switch : adresse de l'API (`api.j3ds.fr` supposée), version PHP, limites d'envoi, SMTP de `contact@j3ds.fr`.

## Prochaine action concrète
Après autorisation : premier commit de l'arborescence, push, puis lecture du résultat GitHub Actions.

## JP et JPGLOB
- JP (cube autonome) : 100 % implémenté, 70 % testé, 0 % validé.
- JPGLOB (portfolio luxe 3D complet) : environ 38 %.

## 2026-12-19 — branche feat/portfolio-unifie (locale, non poussée)

Fait (build `npm run build` réussi, `php -l` sans erreur) :
- 5 thèmes (sombre, clair, bleu, doré, monograph) : variables CSS dans `frontend/src/index.css`, couleurs Tailwind branchées dessus, 184 couleurs en dur remplacées, `ThemeProvider` + `ThemeSwitcher`.
- API : entité `SiteSetting`, `GET /api/settings` (public), `PUT /api/admin/settings/{key}` (ROLE_ADMIN), migration `Version20261219000000` (les deux espaces démarrent désactivés).
- /admin : onglet « Accès espaces » avec interrupteurs Expérience 3D et J3DS Agency AI.
- `SpaceGate` / `SpaceLink` : espace désactivé = « En cours de développement », y compris en accès direct.
- Routes `/experience` et `/agency` protégées (contenu provisoire).

Reste à faire : ThemeSwitcher et boutons SpaceLink dans `Navbar.jsx`, accueil type GitHub (`Home.jsx`), vraies pages `/experience` (hub 4 cartes) et `/agency` (offre Maxooh like), routes françaises, tests navigateur des 5 thèmes, migration à exécuter en local. Non testé : l'API (PHP/Composer non lancés).
Le `.env` versionné n'a pas été touché (attente accord de Dimitri).

### Mise à jour 2026-12-19 18:15 (validations de Dimitri)
- Thèmes : 4 au lieu de 5. Bleu par défaut, Monograph, clair, sombre ; le doré est retiré du portfolio.
- Sélecteur : un seul rond (thème actif), qui déploie les autres thèmes au clic (Échap ou clic ailleurs pour fermer).
- Menu : boutons « Expérience 3D » et « J3DS Agency AI » (grisés tant que /admin ne les active pas) ; menu complet à partir de 1280 px, menu mobile en dessous.
- Vérifié dans le navigateur (build de production servi en local) : thème bleu par défaut, bascule Monograph, sélecteur mobile.
- Réorientation : portfolio = bleu + Monograph ; la page « Développeur de l’Extrême » (public/experience.html) devient le portail 3D, titre validé « Développeur web, explorateur 3D » (à appliquer).

### Mise à jour 2026-12-19 18:25
- Portail 3D (public/experience.html) : titre « Développeur web, explorateur 3D » appliqué (titre de page, hero, édition Réunion). Édition Paris inchangée (« Architecte du Digital »), à arbitrer.
- Accueil (Home.jsx) reconstruit sur le portfolio bleu local : badge disponibilité, « Jean Dimitri DAMOUR, Développeur fullstack », mayalabdel.com, technologies, faits vérifiables (sans les chiffres inventés de la version locale), réalisations, et deux cartes Expérience 3D / J3DS Agency AI qui passent par les interrupteurs /admin.
- Vérifié dans le navigateur (build de production) : thèmes bleu et Monograph, portail 3D.
- Limite connue : /experience.html reste accessible en tapant son adresse, même si l’espace est désactivé (page statique). À traiter côté serveur (.htaccess ou contrôleur) au déploiement.
- Reste : vraies pages /experience (hub) et /agency (offre Maxooh like), routes françaises, tests API Symfony.

### Mise à jour 2026-12-19 18:30 (décisions de Dimitri)
- Édition Paris du portail : « Architecte du Digital » conservé.
- Accueil : bloc chiffres avec « X » (projets, clients, années, satisfaction), à remplir plus tard par Dimitri avec des valeurs vérifiées. Ne pas mettre en ligne avec des X.

## 2026-12-19 — Page J3DS Agency AI (React)

- `apps/portfolio/frontend/src/pages/Agency.jsx` : nouvelle page `/agency` (derrière SpaceGate `agency_ai`), qui remplace le placeholder `<Home/>` dans `App.jsx`.
- Parcours : accroche + « carnet du mois », démonstration animée en 4 étapes, service en 4 onglets, comparatif agence / J3DS, 3 formules (Départ 79, Essor 129, Pilote 199 € HT, annuel 790/1290/1990), premier mois (J1 → J30), J3DS Projets + formulaire, FAQ, appel final avec 4 garanties.
- Design « luxe » propre à J3DS (classes `.lux` dans `index.css` : titres Cormorant Garamond, filets dorés, cadres à coins, chiffres romains, boutons rectangulaires). Fonctionne avec les 4 thèmes.
- Décisions Dimitri : essai = 1 mois ; « Équipe à Paris », adresse du siège à compléter (`HQ_ADDRESS`) après domiciliation ; reprendre le système de la référence, jamais son design ni ses textes.
- Formulaire « Décrivez votre projet » → `POST /api/contact` (name, email, phone, budget, subject `[J3DS Agency AI] <type>`, message objectif + délai, honeypot `website`).
- À valider : prix et volumes, nom « Jade », prestataire de paiement, vidéo de démo à la place de l'animation.
- Vérifié : `npm run build` OK ; rendu navigateur (vite preview + API simulée) en bleu, clair, sombre, Monograph. Non testé : envoi réel du formulaire (API Symfony non lancée).

## 2026-12-19 — Hub des expériences 3D

- `public/experience.html` : nouvelle section `#experiences` (portail) avec 4 cartes : globe des mots, L'assemblage (PC 3D), cube vidéo, Cockpit School (bientôt, désactivé). Le bouton du hero mène à ce portail.
- `public/globe.html` (nouveau) : sphère de 32 mots (répartition de Fibonacci), rotation automatique et au glisser, clic = définition (catégories front / back / 3D). Sans dépendance, accessible au clavier, respecte « réduire les animations ».
- `public/pc-3d.html` : copie de `j3ds-assemblage-standalone.html` (Downloads\DOSSIER FICHIERS REDMI NOTE 15\downloads), avec un lien fixe « ← Les expériences 3D ».
- `public/cube.html` : ajout du même lien de retour.
- Vérifié : build OK ; globe, portail et PC 3D affichés dans le navigateur.
- [À VÉRIFIER] Cube vidéo : sans l'API Symfony il affiche « Impossible de charger l'expérience » (appel `/api/cube-videos`). Test de bout en bout à faire avec le backend + la base (migrations) lancés.

## 2026-12-19 — Test de bout en bout de l'API et du cube vidéo (local, validé par Dimitri)

- Test fait dans une copie du backend (dossier temporaire), avec une base dédiée `j3ds_portfolio_test` sur le MySQL de Laragon et `php -S 127.0.0.1:8000`. Aucun service Laragon redémarré ; `.env` du dépôt inchangé (surcharges dans un `.env.local` de la copie, non versionné).
- [FAIT VÉRIFIÉ] Migrations OK (3), `site_setting` créé avec les 2 espaces désactivés. Inscription du 1er compte → ROLE_ADMIN, connexion JWT, `PUT /api/admin/settings/*` OK, envoi d'une vidéo de test (face Droite, mode Réunion), `GET /api/cube-videos` la renvoie, et le cube la lit dans le navigateur.
- Corrections du dépôt nécessaires pour que l'API démarre :
  - `config/routes.yaml` : import des contrôleurs par attributs (sans lui, aucune route `/api/*` hors login n'existait → 404).
  - `config/packages/framework.yaml` : `enable_annotations` (retiré en Symfony 7) → `enable_attributes`.
  - `bin/console` ajouté (absent du dépôt).
- [À VÉRIFIER / décision Dimitri] `composer.json` fixe Symfony 7.0.*, version en fin de vie avec des failles connues : Composer refuse l'installation par défaut. Recommandation : passer à Symfony 7.4 (LTS). Pas de `composer.lock` versionné.
- [À VÉRIFIER] Les clés JWT (`config/jwt/*.pem`) doivent être générées sur chaque environnement (`OPENSSL_CONF` à définir sous Windows/Laragon).
- Base `j3ds_portfolio_test` laissée en place (compte et vidéo de test) : à supprimer quand Dimitri le souhaite.

## 2026-12-19 — Passage à Symfony 7.4 (validé par Dimitri)

- `composer.json` : toutes les contraintes Symfony 7.0.* → 7.4.* ; `composer.lock` versionné (Symfony v7.4.27, « No security vulnerability advisories found »).
- [FAIT VÉRIFIÉ] Avec la config du dépôt telle quelle : cache:clear et lint:container OK, 21 routes /api, migrations OK sur base vierge, inscription admin, connexion JWT, interrupteur agency_ai, envoi vidéo (Paris, face Plafond), lecture publique, POST /api/contact OK (SMTP localhost = Mailpit).
- Base de test `j3ds_portfolio_test` supprimée (accord de Dimitri). JEUXCOMPLETS et services Laragon non touchés.

## 2026-12-20 — Projet prêt à lancer dans laragon/www + finitions du routage

- `C:\laragon\www\j3ds-portfolio-unifie` = le projet unifié (branche feat/portfolio-unifie). Rendu lançable en local : `vendor/` installé (Symfony 7.4), clés JWT générées, `.env.local` (non versionné) vers la base `j3ds_portfolio` du MySQL Laragon, base créée et migrée. `.env` inchangé.
- Adresses françaises : `/a-propos`, `/competences`, `/projets`, `/tarifs` (menu, pied de page, accueil). Les anciennes adresses anglaises redirigent.
- `ScrollToTop` : retour en haut de page à chaque changement d'adresse (sauf ancre).
- `SpaceGate` : un admin connecté voit un espace fermé, avec le bandeau « Aperçu admin … fermé au public ». Le public voit toujours « En cours de développement ».
- `.gitignore` backend : `/config/reference.php` (fichier généré par Symfony 7.4).
- [FAIT VÉRIFIÉ] Build OK ; /pricing → /tarifs ; /agency fermé pour un visiteur ; aperçu admin affiché après connexion (compte de test sur base temporaire, supprimée ensuite) ; retour en haut de page constaté.
- Toujours ouvert : `.env` versionné sur GitHub (retrait + rotation des secrets) — en attente d'un oui explicite de Dimitri ; blocage serveur de /experience.html quand l'espace est fermé.
