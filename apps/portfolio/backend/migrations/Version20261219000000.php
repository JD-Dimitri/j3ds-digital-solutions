<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261219000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Table site_setting : accès aux espaces Expérience 3D et J3DS Agency AI (gérés depuis /admin)';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE site_setting (
            setting_key VARCHAR(64) NOT NULL,
            enabled TINYINT(1) NOT NULL,
            updated_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            PRIMARY KEY(setting_key)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        // Les deux espaces ne sont pas finalisés : désactivés au départ.
        $this->addSql("INSERT INTO site_setting (setting_key, enabled, updated_at) VALUES
            ('experience_3d', 0, NOW()),
            ('agency_ai', 0, NOW())");
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE site_setting');
    }
}
