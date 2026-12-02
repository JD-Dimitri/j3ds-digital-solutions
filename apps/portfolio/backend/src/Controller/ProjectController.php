<?php

namespace App\Controller;

use App\Entity\Project;
use App\Repository\ProjectRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/projects', name: 'api_projects_')]
class ProjectController extends AbstractController
{
    #[Route('', name: 'list', methods: ['GET'])]
    public function list(ProjectRepository $repo): JsonResponse
    {
        $projects = $repo->findBy([], ['createdAt' => 'DESC']);

        $data = array_map(fn(Project $p) => [
            'id'          => $p->getId(),
            'title'       => $p->getTitle(),
            'description' => $p->getDescription(),
            'tech_stack'  => $p->getTechStack(),
            'image'       => $p->getImage(),
            'pdf_file'    => $p->getPdfFile(),
            'github_link' => $p->getGithubLink(),
            'demo_link'   => $p->getDemoLink(),
            'created_at'  => $p->getCreatedAt()->format('Y-m-d'),
        ], $projects);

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

        $project = new Project();
        $project->setTitle($data['title']);
        $project->setDescription($data['description'] ?? null);
        $project->setTechStack($data['tech_stack'] ?? []);
        $project->setImage($data['image'] ?? null);
        $project->setPdfFile($data['pdf_file'] ?? null);
        $project->setGithubLink($data['github_link'] ?? null);
        $project->setDemoLink($data['demo_link'] ?? null);

        $errors = $validator->validate($project);
        if (count($errors) > 0) {
            return $this->json(['message' => (string) $errors], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $em->persist($project);
        $em->flush();

        return $this->json([
            'id'      => $project->getId(),
            'title'   => $project->getTitle(),
            'message' => 'Projet créé avec succès',
        ], Response::HTTP_CREATED);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(Project $project): JsonResponse
    {
        return $this->json([
            'id'          => $project->getId(),
            'title'       => $project->getTitle(),
            'description' => $project->getDescription(),
            'tech_stack'  => $project->getTechStack(),
            'image'       => $project->getImage(),
            'pdf_file'    => $project->getPdfFile(),
            'github_link' => $project->getGithubLink(),
            'demo_link'   => $project->getDemoLink(),
            'created_at'  => $project->getCreatedAt()->format('Y-m-d'),
        ]);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(
        Project $project,
        Request $request,
        EntityManagerInterface $em,
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        if (isset($data['title']))       $project->setTitle($data['title']);
        if (isset($data['description'])) $project->setDescription($data['description']);
        if (isset($data['tech_stack']))  $project->setTechStack($data['tech_stack']);
        if (isset($data['image']))       $project->setImage($data['image']);
        if (isset($data['pdf_file']))    $project->setPdfFile($data['pdf_file']);
        if (isset($data['github_link'])) $project->setGithubLink($data['github_link']);
        if (isset($data['demo_link']))   $project->setDemoLink($data['demo_link']);

        $em->flush();

        return $this->json(['message' => 'Projet mis à jour', 'id' => $project->getId()]);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(Project $project, EntityManagerInterface $em): JsonResponse
    {
        $em->remove($project);
        $em->flush();

        return $this->json(['message' => 'Projet supprimé'], Response::HTTP_OK);
    }
}
