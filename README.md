# Makeup Brands — annuaire et API REST

**🌐 Déploiement Vercel :** _en attente d’une URL de production vérifiée_.

**📂 GitHub :** https://github.com/lina-techno/makeup-brands-list-api

![Documentation française](https://img.shields.io/badge/Documentation-Fran%C3%A7ais-275f90) ![Stack](https://img.shields.io/badge/Stack-Web-444) ![Vercel](https://img.shields.io/badge/Vercel-%C3%A0%20configurer-lightgrey)

---

## À propos du projet

Annuaire et API JSON des marques de maquillage, avec recherche par nom, catégories et pays, ainsi qu’une interface HTML rendue par Express.

## Fonctionnalités

- Recherche et filtres par catégorie et pays
- Routes REST `/api/brands`, `/api/brands-list`, `/api/brands/:id`
- Page d’annuaire HTML générée côté serveur
- Réponses JSON intégrables dans des clients externes

## Stack technique

Node.js 22 · Express 5 · JavaScript ES Modules · CORS · HTML SSR

## Architecture

`server.js · api/index.js · data/brands.js · package.json · vercel.json`

## Démarrer localement

```bash
npm ci && npm run dev
```

L’API démarre sur le port 5000 par défaut.
\n## Exemples de requêtes\n\n```bash\ncurl http://localhost:5000/api/brands-list\ncurl 'http://localhost:5000/api/brands?search=chanel'\ncurl http://localhost:5000/api/brands/1\n```\n
## Déploiement Vercel

1. Ajouter le **code source de l’archive** à la racine de ce dépôt.
2. Installer l’intégration GitHub dans l’équipe Vercel **lina** ; sans cette liaison, Vercel refuse l’import automatique de ce dépôt.
3. Importer le dépôt sur Vercel, avec la branche de production `main` et la racine `./`.
4. Conserver le point d’entrée `api/index.js` et la configuration `vercel.json`.
5. Valider les fonctionnalités et remplacer l’indication en tête de ce README par **l’URL Vercel réellement déployée**.

## Qualité et sécurité

- Versionner les sources, mais jamais les secrets ou les dépendances installées.
- Utiliser les fichiers `.gitignore`, `.editorconfig` et les vérifications de syntaxe.
- Conserver les licences et attributions des ressources tierces.
- Les listes de marques et les URLs externes peuvent évoluer ; vérifier régulièrement les données.

## Statut de livraison

La documentation et la configuration Git sont préparées. **La copie intégrale des fichiers de l’archive et son déploiement ne sont pas encore confirmés sur ce dépôt.**
