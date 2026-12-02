<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20240102000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Table cube_video : vidéos des faces du cube 3D (gérées depuis /admin)';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE cube_video (
            id INT AUTO_INCREMENT NOT NULL,
            mode VARCHAR(16) NOT NULL,
            face SMALLINT NOT NULL,
            path VARCHAR(500) NOT NULL,
            original_name VARCHAR(255) NOT NULL,
            mime VARCHAR(100) NOT NULL,
            size INT NOT NULL,
            updated_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            UNIQUE INDEX uniq_cube_video_mode_face (mode, face),
            PRIMARY KEY(id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE cube_video');
    }
}
