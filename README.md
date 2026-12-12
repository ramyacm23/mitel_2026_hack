# Health Tech-A-Thon 2026

Participant and admin portal for the 24-hour Health Tech-A-Thon at Vellore Institute of Technology, Chennai. The interface follows the supplied event poster: deep navy surfaces, cyan ECG and circuit details, outlined panels, and restrained domain accent colors. The original poster is preserved at `public/mitel_theme.jpeg` and shown on the public landing page.

## Technology

- Next.js App Router, React and TypeScript
- Tailwind CSS 4 with shared CSS design tokens
- Supabase Auth, Postgres and Row Level Security
- Lucide React icons, React Hook Form, Zod and Sonner

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` and in the Vercel project environment. Apply the SQL files in `supabase/migrations/` to the Supabase project before using the problem selection and publication flows. Vercel deployment is managed separately.

## Routes

| Route | Experience |
| --- | --- |
| `/` | Public event landing page, five domains, event overview, timeline, coordinators and poster |
| `/login` | Supabase Auth sign-in |
| `/register` | Participant registration |
| `/dashboard` | Participant summary, selected problem, event status, announcements and quick access |
| `/dashboard/about` | Event details, organisers, coordinators and announcements |
| `/dashboard/problems` | Published problem statements, capacity counts and participant choice |
| `/dashboard/problems/[id]` | Detailed view of a published problem statement |
| `/dashboard/submission` | Presentation submission tied to the participant's selected problem |
| `/admin` | Admin-only publication controls, capacity overview and marks management |

The participant sidebar has four primary sections: Home, About & Announcements, Problem Statements, and PPT Submission.

## Problem statement slots and publication

- The 15 draft prompts are hardcoded in `src/lib/mock-data.ts`: one hardware and two software briefs in each of the five domains. Edit these prompts there before release.
- Admins enable a category-specific toggle in `/admin` to unlock its publish and unpublish buttons. The hardware and software controls are independent and admin-only.
- Each participant account can hold one problem choice. Per domain, hardware has 3 slots and both software briefs share 7 slots, for a domain cap of 10 and a total capacity of 50.
- Supabase enforces these limits atomically through `choose_problem_statement`, including when multiple participants select at the same time.
- Participants can delete their selected choice from the dashboard or its problem card. This releases the slot and removes the problem association from their saved presentation while keeping the presentation title and link.
- The previous PPT evaluation prompts are no longer used in the participant flow. Announcements remain empty until organisers add them.
- The existing presentation submission deadline is 10 December 2026 at midnight IST; server actions reject submissions after it.
- The admin marks table accepts three rounds and calculates the displayed total from all three.

## Supabase setup

Apply the migrations in `supabase/migrations/` after the existing admin policies. They create publication and assignment tables, seed the 15 stable problem IDs, apply row-level security, add the atomic choice and capacity functions, and create the admin publication toggles. They also enable the existing admin judging override and add Round 3 marks. Keep the IDs in the migration aligned with the hardcoded prompts in `src/lib/mock-data.ts`.

## Project structure

```text
public/
  mitel_theme.jpeg
src/
  app/                  App Router pages and actions
    admin/              Admin publication controls and marks management
    dashboard/          Participant portal, problem selection and submissions
  components/           Dashboard, admin, layout, form and UI components
  lib/                  Event data, hardcoded problem briefs and Supabase clients
  types/                Shared TypeScript types
supabase/
  migrations/           Database policies and problem slot schema
```
