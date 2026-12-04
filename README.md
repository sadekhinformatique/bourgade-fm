# BOURGADE FM 94.3 — application web

Lecteur en direct de **Bourgade FM** (Ouahigouya, Burkina Faso), installable comme
application (PWA) sur téléphone et ordinateur.

## Développement

```bash
npm install
npm run dev      # http://localhost:5173
```

Autres commandes :

```bash
npm run build      # build de production dans dist/
npm run preview    # sert le build
npm run typecheck  # vérification TypeScript
```

## Personnalisation

Tout se règle dans **`config/station.config.ts`** :

- `name`, `shortName`, `slogan`, `description`, `frequency`, `location`
- `streamUrl` / `streamType` (Icecast, Shoutcast ou HLS)
- `logo` (`/logo.png` ; vide = monogramme avec `shortName`)
- `theme.primary` / `theme.accent`
- `about`, `contact`, `socials`, `schedule`
- `features` : activer/désactiver visualiseur, faits, grille, réseaux sociaux
- `seo`, `footerNote`

Les images vont dans `public/` : `logo.png`, `icon-192.png`,
`icon-maskable-512.png`, `apple-touch-icon.png`, `og-image.png`.

## Bloc « Le saviez-vous »

Il fonctionne **sans clé** : les faits de `config/station.config.ts`
(`facts`) sont affichés. Pour activer la génération par Gemini, définir
`GEMINI_API_KEY` dans un fichier `.env` avant le build. Sans clé, aucune
requête n'est envoyée et aucune erreur n'apparaît.

## Déploiement

Netlify est déjà configuré par `netlify.toml` : `npm run build`, publication de
`dist/`, redirection SPA. Un push sur `main` suffit à redéployer le site relié.

## PWA

`public/manifest.json` (nom, icônes, couleurs) et `public/sw.js`
(network-first : les visiteurs reçoivent toujours la dernière version publiée).
En cas de modification du shell, incrémenter `CACHE_VERSION` dans `sw.js`.
