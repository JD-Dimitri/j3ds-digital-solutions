<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api', name: 'api_auth_')]
class AuthController extends AbstractController
{
    /**
     * POST /api/register
     * Premier compte → ROLE_ADMIN. Suivants → ROLE_USER (consultation seulement).
     */
    #[Route('/register', name: 'register', methods: ['POST'])]
    public function register(
        Request $request,
        EntityManagerInterface $em,
        UserPasswordHasherInterface $hasher,
        ValidatorInterface $validator,
    ): JsonResponse {
        $data = json_decode($request->getContent(), true) ?? [];

        if (empty($data['email']) || empty($data['password'])) {
            return $this->json(['message' => 'Email et mot de passe requis'], Response::HTTP_BAD_REQUEST);
        }

        if (strlen($data['password']) < 8) {
            return $this->json(['message' => 'Le mot de passe doit contenir au moins 8 caractères'], Response::HTTP_BAD_REQUEST);
        }

        $existing = $em->getRepository(User::class)->findOneBy(['email' => $data['email']]);
        if ($existing) {
            return $this->json(['message' => 'Cet email est déjà utilisé'], Response::HTTP_CONFLICT);
        }

        $user = new User();
        $user->setEmail($data['email']);
        $user->setPassword($hasher->hashPassword($user, $data['password']));

        // Premier utilisateur = Admin, les suivants = User standard
        $userCount = $em->getRepository(User::class)->count([]);
        $user->setRoles($userCount === 0 ? ['ROLE_ADMIN'] : ['ROLE_USER']);

        $errors = $validator->validate($user);
        if (count($errors) > 0) {
            return $this->json(['message' => (string) $errors], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $em->persist($user);
        $em->flush();

        return $this->json([
            'message' => 'Compte créé avec succès',
            'email'   => $user->getEmail(),
            'roles'   => $user->getRoles(),
        ], Response::HTTP_CREATED);
    }

    /** GET /api/me — infos utilisateur connecté */
    #[Route('/me', name: 'me', methods: ['GET'])]
    public function me(#[CurrentUser] ?User $user): JsonResponse
    {
        if (!$user) {
            return $this->json(['message' => 'Non authentifié'], Response::HTTP_UNAUTHORIZED);
        }

        return $this->json([
            'id'       => $user->getId(),
            'email'    => $user->getEmail(),
            'roles'    => $user->getRoles(),
            'is_admin' => $user->isAdmin(),
        ]);
    }

    /** GET /api/admin/users — liste utilisateurs (admin) */
    #[Route('/admin/users', name: 'list_users', methods: ['GET'])]
    public function listUsers(EntityManagerInterface $em): JsonResponse
    {
        $this->denyAccessUnlessGranted('ROLE_ADMIN');
        $users = $em->getRepository(User::class)->findAll();
        $data  = array_map(fn(User $u) => [
            'id'    => $u->getId(),
            'email' => $u->getEmail(),
            'roles' => $u->getRoles(),
        ], $users);

        return $this->json($data);
    }

    /** POST /api/admin/promote/{id} — promouvoir en admin */
    #[Route('/admin/promote/{id}', name: 'promote', methods: ['POST'])]
    public function promote(User $targetUser, EntityManagerInterface $em): JsonResponse
    {
        $this->denyAccessUnlessGranted('ROLE_ADMIN');
        $roles = $targetUser->getRoles();
        if (!in_array('ROLE_ADMIN', $roles)) {
            $roles[] = 'ROLE_ADMIN';
            $targetUser->setRoles(array_unique($roles));
            $em->flush();
        }

        return $this->json(['message' => 'Utilisateur promu administrateur', 'roles' => $targetUser->getRoles()]);
    }

    /** POST /api/admin/demote/{id} — rétrograder en user */
    #[Route('/admin/demote/{id}', name: 'demote', methods: ['POST'])]
    public function demote(User $targetUser, EntityManagerInterface $em): JsonResponse
    {
        $this->denyAccessUnlessGranted('ROLE_ADMIN');

        if ($targetUser->getEmail() === $this->getUser()->getUserIdentifier()) {
            return $this->json(['message' => 'Vous ne pouvez pas modifier votre propre rôle'], Response::HTTP_FORBIDDEN);
        }

        $targetUser->setRoles(['ROLE_USER']);
        $em->flush();

        return $this->json(['message' => 'Droits admin révoqués', 'roles' => $targetUser->getRoles()]);
    }
}
