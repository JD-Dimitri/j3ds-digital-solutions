<?php

namespace App\Controller;

use App\Entity\SiteSetting;
use App\Repository\SiteSettingRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Accès aux espaces « Expérience 3D » et « J3DS Agency AI ».
 *  - Lecture publique : GET /api/settings            → {"experience_3d": true, "agency_ai": false}
 *  - Écriture (ROLE_ADMIN, règle ^/api/admin) :
 *      PUT /api/admin/settings/{key}   corps JSON {"enabled": true|false}
 */
class SiteSettingController extends AbstractController
{
    #[Route('/api/settings', name: 'api_settings_list', methods: ['GET'])]
    public function list(SiteSettingRepository $repo): JsonResponse
    {
        $response = $this->json($repo->allAsMap());
        // Un changement fait dans /admin doit apparaître vite côté visiteurs.
        $response->setPublic();
        $response->setMaxAge(30);

        return $response;
    }

    #[Route('/api/admin/settings/{key}', name: 'api_admin_settings_update', methods: ['PUT'])]
    public function update(string $key, Request $request, SiteSettingRepository $repo, EntityManagerInterface $em): JsonResponse
    {
        if (!in_array($key, SiteSetting::KEYS, true)) {
            return $this->json(['error' => 'Réglage inconnu'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        if (!is_array($data) || !array_key_exists('enabled', $data) || !is_bool($data['enabled'])) {
            return $this->json(['error' => 'Champ « enabled » booléen requis'], Response::HTTP_BAD_REQUEST);
        }

        $setting = $repo->find($key) ?? new SiteSetting($key);
        $setting->setEnabled($data['enabled']);
        $em->persist($setting);
        $em->flush();

        return $this->json($repo->allAsMap());
    }
}
