# SoMart Prime — Frontend

E-commerce marketplace frontend for **SoMart**, built with TanStack Start, React 19, and Tailwind CSS.

## Tech Stack

- [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router)
- React 19 + TypeScript
- Tailwind CSS 4 + Radix UI
- Supabase (auth & database)
- Vite 7

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or bun)

### Installation

```bash
git clone https://github.com/mohamedarap2024/somart-prime.git
cd somart-prime
npm install
```

### Environment Variables

1. Copy the example env file:

```bash
cp .env.local.example .env.local
```

2. Fill in your Supabase credentials (see `.env.setup.md` for detailed steps):

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # UI components & layouts
├── hooks/          # React hooks (auth, etc.)
├── lib/            # API client, auth, Supabase, utilities
├── routes/         # File-based routes (TanStack Router)
└── types/          # Shared TypeScript types
```

## Documentation

- [Authentication Guide](./AUTHENTICATION.md)
- [Backend Integration](./BACKEND_INTEGRATION.md)
- [Supabase Setup](./.env.setup.md)

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run lint`  | Run ESLint               |
| `npm run format`| Format with Prettier     |

## License

Private — All rights reserved.
