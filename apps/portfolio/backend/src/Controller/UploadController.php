<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\String\Slugger\SluggerInterface;

#[Route('/api', name: 'api_upload_')]
class UploadController extends AbstractController
{
    private const ALLOWED_MIME = [
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/gif',
        'application/pdf',
    ];

    private const MAX_SIZE = 10 * 1024 * 1024; // 10 Mo

    #[Route('/upload', name: 'file', methods: ['POST'])]
    public function upload(Request $request, SluggerInterface $slugger): JsonResponse
    {
        $file = $request->files->get('file');

        if (!$file) {
            return $this->json(['error' => 'Aucun fichier reçu'], Response::HTTP_BAD_REQUEST);
        }

        // Validation taille
        if ($file->getSize() > self::MAX_SIZE) {
            return $this->json(['error' => 'Fichier trop lourd (max 10 Mo)'], Response::HTTP_BAD_REQUEST);
        }

        // Validation type MIME
        $mime = $file->getMimeType();
        if (!in_array($mime, self::ALLOWED_MIME, true)) {
            return $this->json([
                'error' => "Type de fichier non autorisé : {$mime}. Autorisés : jpg, png, webp, gif, pdf",
            ], Response::HTTP_UNSUPPORTED_MEDIA_TYPE);
        }

        // Nom de fichier sécurisé
        $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
        $safeName     = $slugger->slug($originalName);
        $extension    = $file->guessExtension() ?? $file->getClientOriginalExtension();
        $fileName     = $safeName . '-' . uniqid() . '.' . $extension;

        // Répertoire de destination
        $uploadDir = $this->getParameter('kernel.project_dir') . '/public/uploads';

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        try {
            $file->move($uploadDir, $fileName);
        } catch (\Exception $e) {
            return $this->json(['error' => 'Erreur lors du déplacement du fichier'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }

        $relativePath = '/uploads/' . $fileName;

        return $this->json([
            'message'  => 'Fichier uploadé avec succès',
            'path'     => $relativePath,
            'filename' => $fileName,
            'mime'     => $mime,
            'size'     => $file->getSize(),
        ], Response::HTTP_CREATED);
    }
}
