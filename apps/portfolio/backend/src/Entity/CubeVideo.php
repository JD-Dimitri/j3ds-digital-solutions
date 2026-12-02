<?php

namespace App\Entity;

use App\Repository\CubeVideoRepository;
use Doctrine\ORM\Mapping as ORM;

/**
 * Une vidéo affichée sur une face du cube 3D public.
 * Une seule vidéo par couple (mode, face) : la remplacer écrase l'ancienne.
 *
 * face : 0 Droite · 1 Gauche · 2 Plafond · 3 Sol · 4 Derrière · 5 Devant
 * mode : "reunion" ou "paris"
 */
#[ORM\Entity(repositoryClass: CubeVideoRepository::class)]
#[ORM\Table(name: 'cube_video')]
#[ORM\UniqueConstraint(name: 'uniq_cube_video_mode_face', columns: ['mode', 'face'])]
class CubeVideo
{
    public const MODES = ['reunion', 'paris'];
    public const FACE_NAMES = ['Droite', 'Gauche', 'Plafond', 'Sol', 'Derrière', 'Devant'];

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 16)]
    private string $mode = 'reunion';

    #[ORM\Column(type: 'smallint')]
    private int $face = 0;

    /** Chemin public relatif, ex. /uploads/videos/reunion-5-ab12cd.mp4 */
    #[ORM\Column(length: 500)]
    private string $path = '';

    #[ORM\Column(length: 255)]
    private string $originalName = '';

    #[ORM\Column(length: 100)]
    private string $mime = '';

    #[ORM\Column(type: 'integer')]
    private int $size = 0;

    #[ORM\Column(type: 'datetime_immutable')]
    private \DateTimeImmutable $updatedAt;

    public function __construct()
    {
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getId(): ?int { return $this->id; }

    public function getMode(): string { return $this->mode; }
    public function setMode(string $mode): static { $this->mode = $mode; return $this; }

    public function getFace(): int { return $this->face; }
    public function setFace(int $face): static { $this->face = $face; return $this; }

    public function getPath(): string { return $this->path; }
    public function setPath(string $path): static { $this->path = $path; return $this; }

    public function getOriginalName(): string { return $this->originalName; }
    public function setOriginalName(string $name): static { $this->originalName = $name; return $this; }

    public function getMime(): string { return $this->mime; }
    public function setMime(string $mime): static { $this->mime = $mime; return $this; }

    public function getSize(): int { return $this->size; }
    public function setSize(int $size): static { $this->size = $size; return $this; }

    public function getUpdatedAt(): \DateTimeImmutable { return $this->updatedAt; }
    public function touch(): static { $this->updatedAt = new \DateTimeImmutable(); return $this; }
}
