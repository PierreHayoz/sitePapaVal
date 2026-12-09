# therapiebreve.ch

Site d'une page pour le cabinet de thérapie brève de Jean Cuénot.

- `cms/` : Strapi 5, où le contenu se modifie (http://localhost:1337/admin)
- `web/` : Next.js 16 + Tailwind 4, le site public (http://localhost:3000)

## Lancer en local

```
cd cms && npm run develop
cd web && npm run dev
```

## Contenu

Dans Strapi, « 1. Page du site » contient le bloc du haut de page puis la liste des sections.
Chaque section a un champ « Nom dans le menu » : le menu du site est construit à partir de cette liste,
dans le même ordre. « 2. Réglages » contient le téléphone, le bas de page et les textes pour Google.

Types de section disponibles : cartes qui défilent, colonnes de texte, photos et listes,
portrait et texte, texte et encadré, formulaire de contact.

Pour ajouter un type de section :

1. créer le composant dans `cms/src/components/sections/` et l'ajouter à la zone `sections` de `cms/src/api/page/content-types/page/schema.json`
2. créer le composant React dans `web/src/components/sections/` et le déclarer dans `web/src/app/page.jsx`
3. ajouter sa ligne `populate` dans `web/src/lib/strapi.js`

Les libellés français des champs sont dans `cms/src/libelles.js`.

## Côté site

- `web/src/components/sections/` : une section de la page par fichier
- `web/src/components/ui/` : les briques réutilisables (titres, cartes, boutons, champs)
- `web/src/components/layout/` : en-tête, menu, pied de page
- `web/src/app/globals.css` : couleurs et polices

Enregistrer dans Strapi met le site à jour tout de suite (`cms/src/index.js` appelle `web/src/app/api/revalidate`).

## Formulaire

Les messages arrivent dans « Messages reçus ». Pour recevoir aussi un e-mail, remplir `SMTP_*` et `EMAIL_DESTINATAIRE` dans `cms/.env`.

## Mise en ligne

`web` a besoin de `STRAPI_URL`, `REVALIDATE_SECRET` et `STRAPI_TOKEN_FORMULAIRE`.
`cms` a besoin de `WEB_URL`, du même `REVALIDATE_SECRET`, de `DATABASE_CLIENT=postgres` avec `DATABASE_URL`, et d'un stockage durable pour les images.
Strapi doit être joignable pendant le `npm run build` de `web`.
