<?php

namespace App\DataFixtures;

use App\Entity\Project;
use App\Entity\Service;
use App\Entity\User;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

/**
 * Charge les données de démonstration.
 * Usage : php bin/console doctrine:fixtures:load
 */
class AppFixtures extends Fixture
{
    public function __construct(private UserPasswordHasherInterface $hasher) {}

    public function load(ObjectManager $manager): void
    {
        // ── Admin ──────────────────────────────────────────────
        $admin = new User();
        $admin->setEmail('admin@portfolio.dev');
        $admin->setRoles(['ROLE_ADMIN']);
        $admin->setPassword($this->hasher->hashPassword($admin, 'Admin1234!'));
        $manager->persist($admin);

        // ── Projets démo ───────────────────────────────────────
        $projects = [
            ['E-commerce Premium', 'Plateforme e-commerce avec React, panier Stripe, back-office Symfony.', ['React', 'Symfony', 'Stripe', 'MySQL'], 'https://github.com', 'https://demo.example.com'],
            ['SaaS Dashboard', 'Tableau de bord analytique temps réel, charts interactifs, export CSV.', ['React', 'Chart.js', 'Node.js', 'PostgreSQL'], 'https://github.com', null],
            ['App RH', 'Gestion des congés, fiches de paie, organigramme interactif.', ['Symfony', 'Vue.js', 'Docker', 'MySQL'], 'https://github.com', 'https://demo.example.com'],
            ['API Rest Immobilier', 'API REST full complète avec JWT, pagination, recherche géolocalisée.', ['Symfony', 'API Platform', 'Elasticsearch'], 'https://github.com', null],
        ];

        foreach ($projects as [$title, $desc, $stack, $github, $demo]) {
            $p = new Project();
            $p->setTitle($title);
            $p->setDescription($desc);
            $p->setTechStack($stack);
            $p->setGithubLink($github);
            $p->setDemoLink($demo);
            $manager->persist($p);
        }

        // ── Services démo ──────────────────────────────────────
        $services = [
            ['Développement Web', 'Applications web sur-mesure avec React et Symfony.', 1500],
            ['Application Mobile', 'Apps React Native iOS/Android avec backend API.', 2500],
            ['API & Backend', 'API REST robustes, micro-services, JWT, OpenAPI.', 800],
            ['UI/UX Design', 'Interfaces premium type SaaS, design system, prototypes Figma.', 600],
            ['Consulting', 'Audit technique, revue de code, formation équipe.', 150],
            ['Maintenance TMA', 'Mises à jour, monitoring, optimisation, sécurité.', 400],
        ];

        foreach ($services as [$title, $desc, $price]) {
            $s = new Service();
            $s->setTitle($title);
            $s->setDescription($desc);
            $s->setPrice($price);
            $manager->persist($s);
        }

        $manager->flush();
    }
}
