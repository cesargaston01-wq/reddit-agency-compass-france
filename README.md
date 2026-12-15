# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Déployer sur Vercel

Le projet se construit pour Vercel dès que la plateforme y pose sa variable `VERCEL` (cible
`nitro: { preset: "vercel" }` dans `vite.config.ts`). Dans l'aperçu Lovable, la cible reste
celle de Lovable : rien ne change.

1. **Synchroniser avec GitHub** — dans Lovable : *More → Developer → Git → GitHub → Connect*.
   Lovable crée un dépôt GitHub privé et synchronise la branche par défaut (`main`).
2. **Importer sur Vercel** — *Add New → Project* → sélectionner le dépôt GitHub créé.
3. **Réglages de build**
   - Framework preset : **Nitro**
   - Build command : `npm run build`
   - Output directory : laisser vide
   - Node.js : 22
4. **Déployer**.

### À savoir

- Seule l'adresse `https://agencereddit.com` est indexable : toute autre adresse, y compris
  `*.vercel.app`, est servie avec `X-Robots-Tag: noindex, nofollow`. Un déploiement Vercel fait
  donc office de préproduction tant que le domaine n'est pas connecté.
- Aucune variable d'environnement n'est nécessaire aujourd'hui. `VITE_GA4_MEASUREMENT_ID` est
  optionnel (mesure d'audience tierce).
- Les mentions légales et la politique de confidentialité restent incomplètes (identité de
  l'éditeur à fournir) et ne doivent pas être indexées.
