# BookCompare AI

Moderny szkielet SaaS/PWA do porównywania idei z książek non-fiction i wizualizacji powiązań w knowledge graph.

## Start lokalny

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Otwórz `http://localhost:3000`.

## Funkcje MVP

- Next.js 14 + TypeScript + Tailwind
- Split-screen layout 60/40 z Live Preview Panel
- Dashboard, Books, Book details, Compare, Knowledge Graph, Settings
- React Flow knowledge graph
- Mock API endpoints
- Supabase Auth helper routes
- Stripe webhook placeholder
- PostgreSQL schema
- Seed/mock data: 20 książek, 60 idei, 100 powiązań

## Deployment Vercel

1. Dodaj repo na GitHub.
2. Importuj projekt w Vercel.
3. Uzupełnij zmienne z `.env.local.example`.
4. Uruchom migrację `database/schema.sql` w Supabase SQL Editor.
