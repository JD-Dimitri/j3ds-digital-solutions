<?php

namespace App\Controller;

use App\Entity\CubeVideo;
use App\Repository\CubeVideoRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Vidéos des six faces du cube 3D.
 *  - Lecture publique : GET  /api/cube-videos?mode=reunion|paris
 *  - Gestion (ROLE_ADMIN, règle ^/api/admin) :
 *      POST   /api/admin/cube-videos        (multipart : mode, face, file)
 *      DELETE /api/admin/cube-videos/{id}
 */
class CubeVideoController extends AbstractController
{
    private const ALLOWED_MIME = [
        'video/mp4'  => 'mp4',
        'video/webm' => 'webm',
    ];

    /** 150 Mo. Le serveur (php.ini) doit autoriser au moins cette taille : voir DEPLOIEMENT_O2SWITCH.md */
    private const MAX_SIZE = 150 * 1024 * 1024;

    #[Route('/api/cube-videos', name: 'api_cube_videos_list', methods: ['GET'])]
    public function list(Request $request, CubeVideoRepository $repo): JsonResponse
    {
        $mode  = $request->query->get('mode');
        $where = in_array($mode, CubeVideo::MODES, true) ? ['mode' => $mode] : [];

        $items = $repo->findBy($where, ['mode' => 'ASC', 'face' => 'ASC']);

        $response = $this->json(array_map(fn (CubeVideo $v) => $this->serialize($v, $request), $items));
        // La liste change rarement mais doit refléter l'admin rapidement.
        $response->setPublic();
        $response->setMaxAge(60);

        return $response;
    }

    #[Route('/api/admin/cube-videos', name: 'api_admin_cube_videos_upload', methods: ['POST'])]
    public function upload(Request $request, CubeVideoRepository $repo, EntityManagerInterface $em): JsonResponse
    {
        $mode = (string) $request->request->get('mode', '');
        $faceRaw = $request->request->get('face');
        $file = $request->files->get('file');

        if (!in_array($mode, CubeVideo::MODES, true)) {
            return $this->json(['error' => 'Mode invalide (reunion ou paris)'], Response::HTTP_BAD_REQUEST);
        }
        if (!is_numeric($faceRaw) || (int) $faceRaw < 0 || (int) $faceRaw > 5) {
            return $this->json(['error' => 'Face invalide (0 à 5)'], Response::HTTP_BAD_REQUEST);
        }
        $face = (int) $faceRaw;

        if (!$file) {
            return $this->json([
                'error' => 'Aucun fichier reçu. Si la vidéo est lourde, elle dépasse peut-être la limite du serveur (upload_max_filesize / post_max_size).',
            ], Response::HTTP_BAD_REQUEST);
        }
        if (!$file->isValid()) {
            return $this->json(['error' => 'Envoi interrompu : ' . $file->getErrorMessage()], Response::HTTP_BAD_REQUEST);
        }
        if ($file->getSize() > self::MAX_SIZE) {
            return $this->json(['error' => 'Vidéo trop lourde (max 150 Mo)'], Response::HTTP_REQUEST_ENTITY_TOO_LARGE);
        }

        $mime = $file->getMimeType();
        if (!isset(self::ALLOWED_MIME[$mime])) {
            return $this->json([
                'error' => "Format non autorisé : {$mime}. Autorisés : MP4 (H.264), WebM.",
            ], Response::HTTP_UNSUPPORTED_MEDIA_TYPE);
        }

        $originalName = mb_substr($file->getClientOriginalName(), 0, 255);
        $size = (int) $file->getSize();
        // L'extension vient du type réel du fichier, jamais du nom envoyé par le navigateur.
        $fileName = sprintf('%s-%d-%s.%s', $mode, $face, bin2hex(random_bytes(6)), self::ALLOWED_MIME[$mime]);

        $dir = $this->getParameter('kernel.project_dir') . '/public/uploads/videos';
        if (!is_dir($dir) && !mkdir($dir, 0755, true) && !is_dir($dir)) {
            return $this->json(['error' => 'Impossible de créer le dossier des vidéos'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }

        try {
            $file->move($dir, $fileName);
        } catch (\Throwable) {
            return $this->json(['error' => 'Erreur lors de l\'enregistrement du fichier'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }

        $video = $repo->findOneBy(['mode' => $mode, 'face' => $face]);
        $oldPath = $video?->getPath();
        $video ??= (new CubeVideo())->setMode($mode)->setFace($face);
        $video->setPath('/uploads/videos/' . $fileName)
            ->setOriginalName($originalName)
            ->setMime($mime)
            ->setSize($size)
            ->touch();

        $em->persist($video);
        $em->flush();

        // L'ancienne vidéo n'est supprimée qu'une fois la nouvelle enregistrée en base.
        $this->removeFile($oldPath);

        return $this->json($this->serialize($video, $request), Response::HTTP_CREATED);
    }

    #[Route('/api/admin/cube-videos/{id}', name: 'api_admin_cube_videos_delete', requirements: ['id' => '\d+'], methods: ['DELETE'])]
    public function delete(CubeVideo $video, EntityManagerInterface $em): JsonResponse
    {
        $path = $video->getPath();
        $em->remove($video);
        $em->flush();
        $this->removeFile($path);

        return $this->json(['message' => 'Vidéo supprimée']);
    }

    private function serialize(CubeVideo $v, Request $request): array
    {
        return [
            'id'         => $v->getId(),
            'mode'       => $v->getMode(),
            'face'       => $v->getFace(),
            'face_name'  => CubeVideo::FACE_NAMES[$v->getFace()] ?? '',
            'name'       => $v->getOriginalName(),
            'mime'       => $v->getMime(),
            'size'       => $v->getSize(),
            'path'       => $v->getPath(),
            'url'        => $request->getSchemeAndHttpHost() . $v->getPath(),
            'updated_at' => $v->getUpdatedAt()->format(\DATE_ATOM),
        ];
    }

    private function removeFile(?string $publicPath): void
    {
        // Sécurité : on ne supprime que dans public/uploads/videos
        if (!$publicPath || !str_starts_with($publicPath, '/uploads/videos/') || str_contains($publicPath, '..')) {
            return;
        }
        $full = $this->getParameter('kernel.project_dir') . '/public' . $publicPath;
        if (is_file($full)) {
            @unlink($full);
        }
    }
}
