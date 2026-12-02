<?php

namespace App\Entity;

use App\Repository\ProjectRepository;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Serializer\Annotation\Groups;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: ProjectRepository::class)]
class Project
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['project:read'])]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    #[Assert\NotBlank(message: 'Le titre est obligatoire')]
    #[Assert\Length(max: 255)]
    #[Groups(['project:read'])]
    private ?string $title = null;

    #[ORM\Column(type: 'text', nullable: true)]
    #[Groups(['project:read'])]
    private ?string $description = null;

    // Stored as JSON array in the DB
    #[ORM\Column(type: 'json', nullable: true)]
    #[Groups(['project:read'])]
    private array $techStack = [];

    // Relative path to uploaded image, e.g. /uploads/image.png
    #[ORM\Column(length: 500, nullable: true)]
    #[Groups(['project:read'])]
    private ?string $image = null;

    // Relative path to uploaded PDF
    #[ORM\Column(length: 500, nullable: true)]
    #[Groups(['project:read'])]
    private ?string $pdfFile = null;

    #[ORM\Column(length: 500, nullable: true)]
    #[Groups(['project:read'])]
    private ?string $githubLink = null;

    #[ORM\Column(length: 500, nullable: true)]
    #[Groups(['project:read'])]
    private ?string $demoLink = null;

    #[ORM\Column(type: 'datetime_immutable')]
    #[Groups(['project:read'])]
    private \DateTimeImmutable $createdAt;

    public function __construct()
    {
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): ?int { return $this->id; }

    public function getTitle(): ?string { return $this->title; }
    public function setTitle(string $title): static { $this->title = $title; return $this; }

    public function getDescription(): ?string { return $this->description; }
    public function setDescription(?string $description): static { $this->description = $description; return $this; }

    public function getTechStack(): array { return $this->techStack; }
    public function setTechStack(array $techStack): static { $this->techStack = $techStack; return $this; }

    public function getImage(): ?string { return $this->image; }
    public function setImage(?string $image): static { $this->image = $image; return $this; }

    public function getPdfFile(): ?string { return $this->pdfFile; }
    public function setPdfFile(?string $pdfFile): static { $this->pdfFile = $pdfFile; return $this; }

    public function getGithubLink(): ?string { return $this->githubLink; }
    public function setGithubLink(?string $githubLink): static { $this->githubLink = $githubLink; return $this; }

    public function getDemoLink(): ?string { return $this->demoLink; }
    public function setDemoLink(?string $demoLink): static { $this->demoLink = $demoLink; return $this; }

    public function getCreatedAt(): \DateTimeImmutable { return $this->createdAt; }
}
