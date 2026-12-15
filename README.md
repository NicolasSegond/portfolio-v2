# Portfolio — Nicolas Segond

Portfolio interactif qui reproduit un bureau macOS sur ordinateur et un écran d'accueil d'iPhone sur mobile.

**En ligne : https://portfolio-v2-blush-theta.vercel.app**

![Aperçu du portfolio](public/og/portfolio.png)

## Fonctionnalités

- Fenêtres déplaçables et redimensionnables, dock, barre de menu, terminal interactif
- Une URL partageable par fenêtre, onglet et projet, avec les boutons précédent / suivant du navigateur
- Projets présentés en études de cas
- Contenu rendu côté serveur : lisible sans JavaScript, sitemap et données structurées
- Mode allégé automatique sur les appareils peu puissants (`?lite=1` pour le forcer)
- Statistiques GitHub en direct

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion. Tests Playwright, CI GitHub Actions, déploiement Vercel.

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:3000
```

Ou avec Docker : `docker compose up`.

Les statistiques GitHub demandent un jeton dans `.env.local` (le reste du site fonctionne sans) :

```
GITHUB_TOKEN=...
```

## Vérifier

```bash
npm run lint
npm run build
npx playwright install chromium   # la première fois
npm test                          # sur le build de production
```

## Organisation

| Chemin | Rôle |
| --- | --- |
| `src/data/` | Tout le contenu : profil, parcours, projets, textes des pages |
| `src/lib/routes.ts` | Table des URL : quelle adresse ouvre quelle fenêtre |
| `src/components/os/` | Le bureau, les fenêtres, le dock, la version mobile |
| `src/components/os/apps/` | Le contenu de chaque fenêtre |
| `tests/` | Tests de bout en bout |

Pour ajouter un projet, il suffit d'une entrée dans `projects` (`src/data/portfolio.ts`) : sa page, son URL et le sitemap suivent.
