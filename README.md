# Verdant

Verdant explores a niche in adult entertainment that brings together plant-based cooking and food fetish content. The project introduces the concept and invites interested viewers to join a waiting list.

## Development

Verdant is built with Next.js, React, and Prisma with PostgreSQL. To run it locally, configure `DATABASE_URL` in a `.env` file, then install dependencies and start the development server.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Age verification and media

The landing page remains closed because an age-verification provider and private video storage have not yet been integrated. Do not enable access with a self-declaration or place adult media in `public`. Connect a suitable provider, validate its result on the server, and issue short-lived authorized video URLs from private storage before enabling the verified experience.

The previous public CDN copy must be removed or made private at its host. Previously committed media can also remain accessible through Git history, old deployments, and caches; address those separately. Local copies moved to `private-media/` are excluded from Git, but that directory is not a production storage or access-control solution.
