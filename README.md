# Code Matrix Portfolio

Production-ready company portfolio for an IT & software company. Built with Next.js (React), Tailwind CSS, Node.js API routes, and MongoDB.

## Stack
- Frontend: React + Tailwind CSS
- Backend: Node.js (Next.js API routes)
- Database: MongoDB (Mongoose)
- Motion: Framer Motion
- CMS-style content: JSON seed + API-driven collections

## Getting Started
1. Create a `.env` file from `.env.example`.
2. Install dependencies:

```bash
npm install
```

3. Run the dev server:

```bash
npm run dev
```

## Seed the Database
To load the CMS-style JSON data into MongoDB:

```bash
curl -X POST "http://localhost:3000/api/seed?token=dev-seed-token"
```

Or pass a header:

```bash
curl -X POST "http://localhost:3000/api/seed" -H "x-seed-token: dev-seed-token"
```

## Contact Email (Optional)
Set SMTP credentials in `.env` to enable email delivery for contact form submissions:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM`

## API Endpoints
- `GET /api/config`
- `GET /api/services`
- `GET /api/tech`
- `GET /api/projects` (optional `?slug=...`)
- `GET /api/posts` (optional `?slug=...`)
- `GET /api/stats`
- `POST /api/contact`
- `POST /api/seed`

## Folder Structure
```
src/
  app/
    api/              # Node.js backend (API routes)
    blog/             # Blog index + dynamic posts
    projects/         # Dynamic project details
  components/         # Reusable UI sections
  data/               # CMS-style JSON seed content
  lib/                # DB, models, validators, server fetch
public/
```

## Content Management
All marketing copy and UI labels are sourced from `src/data/site.json` and stored in MongoDB after seeding. Update JSON or update records directly in the database for admin-controlled content.

## Performance & SEO
- Dynamic metadata and Open Graph tags
- Sitemap and robots.txt
- JSON-LD schema markup
- Lazy server data fetch with revalidation

## Notes
- Replace placeholder images in `public/images` with real case study assets.
- Adjust `NEXT_PUBLIC_SITE_URL` for production deployments.
