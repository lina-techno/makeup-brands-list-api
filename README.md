# Makeup Brands — Annuaire et API REST

**🌐 Démonstration Vercel :** [https://makeup-brands-list-api-lina-a760.vercel.app](https://makeup-brands-list-api-lina-a760.vercel.app)

**📂 Code source GitHub :** https://github.com/lina-techno/makeup-brands-list-api

![Documentation](https://img.shields.io/badge/documentation-fran%C3%A7ais-26507c) ![Déploiement](https://img.shields.io/badge/Vercel-production-brightgreen)

---

## Présentation

Annuaire interactif de marques de maquillage et de cosmétique. L’application inclut une page HTML rendue par Express et une API JSON pour rechercher, filtrer et consulter les fiches de marques.

## Fonctionnalités

- Annuaire avec recherche textuelle, filtre par catégorie et pays.
- Route HTML de consultation et routes API REST JSON.
- Export de la liste simplifiée des noms et sites web.
- Échappement HTML des contenus affichés.
- Tests automatisés de la structure des données.
- Déploiement Serverless via le point d’entrée `api/index.js`.

## Stack technique

**Node.js 22 · Express 5 · JavaScript ES Modules · CORS · HTML/CSS SSR**

Le projet conserve une architecture légère et indépendante ; aucune migration de framework n’a été introduite inutilement.

## Structure du projet

```text
makeup-brands-api/
├── api/index.js         # Entrée Vercel
├── server.js            # Express, HTML SSR et routes REST
├── data/brands.js       # Collection des marques
├── tests/               # Tests natifs Node.js
├── docs/ et changes/    # Documentation et historique
├── package.json
└── vercel.json
```

## Installation locale

```bash
npm ci
npm run dev
# Vérifications
npm test
```

Le serveur local utilise normalement le port 5000 ; il peut être personnalisé avec la variable `PORT`. L’environnement de déploiement est fourni par Vercel.

## Exemples d’API

```bash
curl 'http://localhost:5000/api/brands?search=chanel'
curl http://localhost:5000/api/brands-list
curl http://localhost:5000/api/brands/1
```

## Déploiement sur Vercel

1. Publier les fichiers à la racine du dépôt GitHub correspondant, sans les fichiers ignorés.
2. Dans Vercel, installer **l’intégration GitHub** pour le compte ou l’organisation qui détient le dépôt. Cette intégration n’était pas encore installée dans l’équipe vérifiée.
3. Importer le dépôt, sélectionner la branche `main` et conserver le répertoire racine `./`.
4. Pour le projet Node.js/Express, utiliser le point d’entrée `api/index.js` et le fichier `vercel.json`.
5. Déployer puis **remplacer la ligne « Démonstration Vercel » tout en haut** par l’URL de production réellement retournée par Vercel. Ne pas présenter une adresse théorique comme une application active.
6. Vérifier la page d’accueil, les principaux parcours, les ressources statiques et les journaux de déploiement.

Une fois la liaison GitHub ↔ Vercel établie, les changements poussés sur `main` peuvent déclencher automatiquement un nouveau déploiement.

## Qualité et maintenance

- Éditer la configuration locale dans des variables d’environnement non versionnées ; ne jamais publier de clés, jetons ni mots de passe.
- `.gitignore` exclut les secrets, dépendances, caches et sorties de build, tout en conservant les sources et les ressources essentielles.
- `.editorconfig` et `.gitattributes` harmonisent les fins de ligne et l’indentation.
- Les vérifications JavaScript disponibles utilisent `node --check` ; les projets Node peuvent être testés avec `npm test`.
- Les fichiers de licence et les crédits liés aux ressources tierces doivent être conservés.

## Licence et contributions

Consultez le fichier `LICENSE` lorsqu’il est présent. Les images, typographies, données historiques et bibliothèques externes peuvent disposer de droits distincts. Les contributions doivent préserver les fonctionnalités existantes et accompagner toute correction d’une vérification reproductible.
