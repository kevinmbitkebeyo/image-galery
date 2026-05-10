# Image Galery

Application web de galerie d'images construite avec Next.js. Elle permet d'uploader une image, de lui associer un titre, puis de l'afficher dans une grille responsive avec un placeholder floute pendant le chargement.

## Fonctionnalites

- Upload d'images via UploadThing
- Creation d'une entree image avec titre et URL
- Persistance des images dans PostgreSQL avec Prisma
- Affichage des images dans une grille type bento
- Generation de placeholders basse definition avec Sharp
- Interface React avec Tailwind CSS, shadcn/ui et Sonner

## Stack technique

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma 7
- PostgreSQL
- UploadThing
- Sharp
- shadcn/ui

## Prerequis

- Node.js 20 ou version compatible avec Next.js 16
- npm
- Une base de donnees PostgreSQL
- Un compte UploadThing

## Installation

Installez les dependances :

```bash
npm install
```

Configurez les variables d'environnement dans un fichier `.env` a la racine du projet :

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
UPLOADTHING_TOKEN="votre_token_uploadthing"
```

Selon la configuration de votre compte UploadThing, les variables legacy `UPLOADTHING_SECRET` et `UPLOADTHING_APP_ID` peuvent aussi etre necessaires.

## Base de donnees

Generez le client Prisma :

```bash
npx prisma generate
```

Appliquez les migrations :

```bash
npx prisma migrate deploy
```

En developpement, vous pouvez aussi utiliser :

```bash
npx prisma migrate dev
```

Le modele principal est `Image` :

```prisma
model Image {
  id        String   @id @default(uuid())
  title     String
  url       String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Lancement

Demarrez le serveur de developpement :

```bash
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

```bash
npm run dev
```

Lance l'application en mode developpement.

```bash
npm run build
```

Compile l'application pour la production.

```bash
npm run start
```

Lance l'application compilee.

```bash
npm run lint
```

Execute ESLint.

## Structure du projet

```text
app/
  actions/image.ts           Actions serveur pour creer et lire les images
  api/uploadthing/           Route API UploadThing
  page.tsx                   Page principale de la galerie
components/
  image-uploader.tsx         Formulaire et dropzone d'upload
  ui/                        Composants d'interface
lib/
  db.ts                      Client Prisma
  sharp.ts                   Generation des placeholders d'images
  uploadthing.ts             Helpers UploadThing cote client
prisma/
  schema.prisma              Schema Prisma
  migrations/                Migrations de base de donnees
```

## Configuration des images distantes

Next.js autorise actuellement les images provenant de l'hote UploadThing configure dans `next.config.ts` :

```ts
images: {
  remotePatterns: [
    {
      hostname: "vpc3f7swh8.ufs.sh",
    },
  ],
}
```

Si UploadThing fournit un autre domaine pour vos fichiers, mettez a jour cette configuration.

## Deploiement

Pour deployer l'application, configurez les variables d'environnement de production, appliquez les migrations Prisma sur la base cible, puis lancez le build :

```bash
npm run build
```

L'application peut etre deployee sur Vercel ou toute plateforme compatible Next.js avec acces a PostgreSQL.
