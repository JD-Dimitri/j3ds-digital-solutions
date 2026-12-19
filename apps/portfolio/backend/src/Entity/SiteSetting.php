<?php

namespace App\Entity;

use App\Repository\SiteSettingRepository;
use Doctrine\ORM\Mapping as ORM;

/**
 * Réglage d'accès du site, modifiable depuis /admin.
 * Une ligne par espace : « experience_3d » et « agency_ai ».
 * Désactivé : le lien reste visible, un clic affiche « En cours de développement ».
 */
#[ORM\Entity(repositoryClass: SiteSettingRepository::class)]
#[ORM\Table(name: 'site_setting')]
class SiteSetting
{
    /** Seules ces clés sont acceptées par l'API. */
    public const KEYS = ['experience_3d', 'agency_ai'];

    #[ORM\Id]
    #[ORM\Column(name: 'setting_key', length: 64)]
    private string $key;

    #[ORM\Column]
    private bool $enabled = true;

    #[ORM\Column]
    private \DateTimeImmutable $updatedAt;

    public function __construct(string $key, bool $enabled = true)
    {
        $this->key = $key;
        $this->enabled = $enabled;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getKey(): string
    {
        return $this->key;
    }

    public function isEnabled(): bool
    {
        return $this->enabled;
    }

    public function setEnabled(bool $enabled): static
    {
        $this->enabled = $enabled;
        $this->updatedAt = new \DateTimeImmutable();

        return $this;
    }

    public function getUpdatedAt(): \DateTimeImmutable
    {
        return $this->updatedAt;
    }
}
