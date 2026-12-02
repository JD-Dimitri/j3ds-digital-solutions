<?php

namespace App\Controller;

use App\Entity\Service;
use App\Repository\ServiceRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/services', name: 'api_services_')]
class ServiceController extends AbstractController
{
    #[Route('', name: 'list', methods: ['GET'])]
    public function list(ServiceRepository $repo): JsonResponse
    {
        $services = $repo->findBy([], ['createdAt' => 'DESC']);

        $data = array_map(fn(Service $s) => [
            'id'          => $s->getId(),
            'title'       => $s->getTitle(),
            'description' => $s->getDescription(),
            'price'       => $s->getPrice(),
        ], $services);

        return $this->json($data);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(
        Request $request,
        EntityManagerInterface $em,
        ValidatorInterface $validator,
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        if (empty($data['title'])) {
            return $this->json(['message' => 'Le titre est obligatoire'], Response::HTTP_BAD_REQUEST);
        }

        $service = new Service();
        $service->setTitle($data['title']);
        $service->setDescription($data['description'] ?? null);
        $service->setPrice(isset($data['price']) ? (float) $data['price'] : null);

        $errors = $validator->validate($service);
        if (count($errors) > 0) {
            return $this->json(['message' => (string) $errors], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $em->persist($service);
        $em->flush();

        return $this->json([
            'id'      => $service->getId(),
            'title'   => $service->getTitle(),
            'message' => 'Service créé',
        ], Response::HTTP_CREATED);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(Service $service, EntityManagerInterface $em): JsonResponse
    {
        $em->remove($service);
        $em->flush();

        return $this->json(['message' => 'Service supprimé']);
    }
}
