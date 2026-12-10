# Crumb

A creator-economy SaaS for chefs, built as a portfolio demo. Follow chefs the way you follow creators: their recipes are free, their cookbooks ship to your door, and 80% of every sale goes to them.

**Live:** https://crumb.irfanulamin.dev · **API:** https://api.crumb.irfanulamin.dev

This repo holds the whole project: the Next.js frontend at the root and the NestJS API in [`backend/`](backend).

> Want to look around without signing up? The sign-in page has one-tap demo accounts for a user, a chef and an admin (read-only).

## Features

- **Three role-based portals:** users, chefs and admins, each with its own dashboard
- **Recipes:** browse, search, filter, save and love recipes; chef profiles you can follow
- **Cookbooks:** chefs sell cookbooks; checkout through Stripe
- **Chef onboarding:** users apply to become chefs; admins review applications
- **Analytics:** chef earnings and engagement charts, platform-wide admin stats
- **Notifications** over Socket.IO (live locally; polled on Vercel)
- **Auth:** email and password with verification and password reset, plus Google sign-in

## Tech stack

**Frontend**

| Area       | Tools                                                |
| ---------- | ---------------------------------------------------- |
| Framework  | Next.js 16 (App Router), React 19, TypeScript        |
| Styling    | Tailwind CSS v4, shadcn/ui, Radix UI                 |
| Data       | TanStack Query, TanStack Table, TanStack Form, Axios |
| Validation | Zod                                                  |
| Charts     | Recharts                                             |
| Motion     | Framer Motion                                        |
| Realtime   | socket.io-client                                     |

**Backend** ([`backend/`](backend))

| Area       | Tools                                              |
| ---------- | -------------------------------------------------- |
| Framework  | NestJS 11, TypeScript                              |
| Database   | MongoDB (Atlas) via Mongoose                       |
| Auth       | JWT in httpOnly cookies, Google OAuth (Passport)   |
| Payments   | Stripe Checkout and webhooks, with refunds         |
| Media      | Cloudinary                                         |
| Email      | Resend                                             |
| Realtime   | Socket.IO                                          |
| Validation | class-validator, global ValidationPipe             |
| Tests      | Jest                                               |
| Hosting    | Vercel (serverless)                                |

## Getting started

Requires Node.js 22+ and pnpm. Start the API in [`backend/`](backend) on port 5000 first (see its README); most pages need it.

```bash
git clone https://github.com/Irfanulamin/crumb.git
cd crumb
pnpm install
cp .env.example .env   # then fill in the values
pnpm dev
```

Open http://localhost:3000.

### Environment variables

| Variable                 | Description                     |
| ------------------------ | ------------------------------- |
| `NEXT_PUBLIC_API_URL`    | Backend API base URL            |
| `NEXT_PUBLIC_SOCKET_URL` | Socket.IO URL for notifications |

### Scripts

| Command      | What it does               |
| ------------ | -------------------------- |
| `pnpm dev`   | Start the dev server       |
| `pnpm build` | Production build           |
| `pnpm start` | Serve the production build |
| `pnpm lint`  | Run ESLint                 |

## Project structure

```
backend/              # NestJS API (own package and README)
app/
├── (guest)/          # sign-in, sign-up, verify email, password reset
├── (user)/           # recipes, cookbooks, chefs, checkout, activity, settings
├── (chef)/chef/      # chef dashboard, recipes, cookbooks, orders, analytics
├── (admin)/admin/    # users, recipes, cookbooks, orders, chef applications
components/           # UI building blocks, grouped by area
hooks/                # data hooks (TanStack Query + Axios), notifications
lib/  types/          # helpers and shared types
public/brand/         # Crumb logo files
```

## Keeping `backend/` in sync

The API is developed in a private repo and deployed from there; `backend/` mirrors it. Pull its latest changes as a squashed snapshot, so private history (which once held a real credential) never reaches this public repo:

```bash
git subtree pull --prefix=backend https://github.com/Irfanulamin/crumb-backend.git main --squash
```
