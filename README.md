# DevOps Demo

API Node.js/Express minimale (`/`, `/health`, `/items`) servant de support à un pipeline CI/CD (Git/GitHub, Jenkins, Docker).

## Décisions techniques
- Application : API Express (Node.js), port 3000
- Runtimes testés : Node 18 et Node 20 (builds parallèles)
- Image Docker : multi-stage, base `node:<version>-alpine`, utilisateur non-root
- Branches : `main` (protégée), `dev`, `feature/*`
- Versionning : tags `vX.Y.Z`

## Convention de commit
Format : `type(scope): message court` (impératif, minuscules)
Types : `feat`, `fix`, `ci`, `docs`, `chore`, `refactor`
Exemples : `feat(app): add /items route`, `ci(jenkins): add cleanup stage`
