# AGENTS.md — règles pour tout assistant IA (ChatGPT, Codex, Z.AI, Termux, PC, etc.)

Projet : PORTFOLIO J3DS. GitHub est la source de vérité du code synchronisé.

## Avant chaque intervention
1. Identifier le dépôt, la branche et le dernier commit.
2. `git status`, `git fetch`, vérifier les divergences.
3. Lire ce fichier et `BILAN_BASCULE_HORS_LIMITE.md`.
4. Examiner les derniers résultats GitHub Actions.
5. Ne jamais supposer qu'une version vue dans une conversation est la plus récente ; comparer avant de modifier.

## Après chaque modification cohérente
Vérifier les différences, exécuter les tests disponibles, contrôler l'absence de secrets,
mettre à jour la passation, puis committer/pousser **uniquement avec autorisation**.

## Interdits sans autorisation explicite
Fusion dans `main`, déploiement ou migration en production, suppression de données, de dépôts
ou de branches, force push, réécriture de l'historique, modification de secrets, toute opération destructive.

## Qualité et traçabilité
- Aucun test annoncé réussi sans preuve d'exécution ; aucun test désactivé pour rendre la CI verte.
- Aucun secret publié (ce dépôt est public). Les fichiers `.env` ne contiennent que des valeurs d'exemple.
- Aucune mention d'assistant IA dans les fichiers ou l'historique publiés, hors attribution légalement requise.
- Ne pas falsifier l'identité des auteurs. Ne supprimer aucune ancienne version sans autorisation.
- Distinguer : implémenté, testé, validé, synchronisé, déployé. Ne jamais gonfler les pourcentages.

## Fin d'intervention
F (fonctionnalités) · TF (tests fonctionnels) · RF (résultats) · BIL (bilan) · JP (progression) · JPGLOB (progression globale).
Raccourci `->bil_hlim` : produire ou actualiser `BILAN_BASCULE_HORS_LIMITE.md`.
