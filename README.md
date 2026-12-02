# Health Tech-A-Thon 2026

Phase 1 frontend foundation for the 24-hour Health Tech-A-Thon at Vellore Institute of Technology, Chennai. The interface follows the supplied event poster: deep navy surfaces, cyan ECG and circuit details, outlined panels, and restrained domain accent colors. The original poster is preserved at `public/mitel_theme.jpeg` and shown on the public landing page.

## Technology

- Next.js App Router, React and TypeScript
- Tailwind CSS 4 with shared CSS design tokens
- shadcn/ui-compatible local components (`components.json`, Radix Slot, CVA, `cn` utility)
- Lucide React icons and Framer Motion reveal animations
- React Hook Form and Zod validation
- Sonner toast notifications

Dependencies are pinned in `package.json` and `package-lock.json` after installation.

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Optional checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

`.env.example` reserves the public Supabase URL and anon key for Phase 2. No backend credentials are needed for this frontend phase. Copy it to `.env.local` only when preparing the future integration; authentication, database, Microsoft Graph and Excel sync are not implemented here.

## Routes

| Route | Experience |
| --- | --- |
| `/` | Public event landing page, five domains, event overview, highlights, timeline, coordinators and poster |
| `/login` | Validated demo sign-in with show/hide password and remember-me behavior |
| `/register` | Validated demo participant profile form |
| `/dashboard` | Participant portal summary, profile preview, event status, countdown, announcements and quick access |
| `/dashboard/home` | Participant event overview, domains, timeline and latest announcement |
| `/dashboard/about` | Event details, organisers, coordinators and sample announcements |
| `/dashboard/problems` | Searchable, filterable illustrative prompts across all five domains |
| `/dashboard/problems/[id]` | Detailed illustrative prompt view |
| `/dashboard/submission` | Validated, non-persistent presentation submission preview |
| `/admin` | Separate placeholder layout for a future admin experience; no admin controls or participant navigation |

The participant sidebar has exactly four primary sections: Home, About & Announcements, Problem Statements, and PPT Submission.

## Demo behavior

- Login and registration are mock flows. They do not authenticate or create participant records. Demo profile state is isolated in `src/lib/mock-auth.ts` so Supabase Auth can replace it later.
- Problem statements and announcements are isolated in `src/lib/mock-data.ts`. Problem prompts are labeled illustrative and are not official released challenges; announcement dates remain placeholders.
- Submission validation runs in the browser. A valid submission only shows a demo response and does not persist or send the form data.
- No registration deadline or submission deadline has been added. Submission deadline is shown as “To be announced.”
- Coordinator names and student phone numbers are transcribed from the supplied event poster. No faculty phone numbers or contact details are inferred.

## Project structure

```text
public/
  mitel_theme.jpeg
src/
  app/                  App Router pages and layouts
    admin/              Separate future admin placeholder
    dashboard/          Participant portal and dashboard routes
    login/               Demo login route
    register/            Demo registration route
  components/
    dashboard/           Participant navigation and page components
    forms/               Auth and submission forms
    landing/             Public event page sections
    layout/              Public header, footer and layout
    ui/                  Shared shadcn/ui-style primitives
  config/                Site and organiser details
  hooks/                 Demo user hook
  lib/                   Event data, validation and isolated mock data/session
  types/                 Shared TypeScript domain types
```

## Phase 2 integration boundary

Replace the demo session functions in `src/lib/mock-auth.ts` with Supabase Auth, move the isolated data in `src/lib/mock-data.ts` behind typed data-access functions, and connect validated submission handling to Supabase with Row Level Security. Keep any Microsoft Graph credentials server-only. This repository currently contains no database client or fake backend adapter.
