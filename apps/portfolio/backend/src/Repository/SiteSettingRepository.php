<?php

namespace App\Repository;

use App\Entity\SiteSetting;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<SiteSetting>
 */
class SiteSettingRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, SiteSetting::class);
    }

    /**
     * Tous les réglages connus, avec « activé » par défaut pour une clé absente de la base.
     *
     * @return array<string, bool>
     */
    public function allAsMap(): array
    {
        $map = array_fill_keys(SiteSetting::KEYS, true);
        foreach ($this->findAll() as $setting) {
            if (array_key_exists($setting->getKey(), $map)) {
                $map[$setting->getKey()] = $setting->isEnabled();
            }
        }

        return $map;
    }
}
