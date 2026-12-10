# Crumb Backend

REST API for the Crumb platform — a marketplace where chefs publish recipes and sell cookbooks.

Built with **NestJS**, **MongoDB**, and **Stripe**.

**Live API:** https://api.crumb.irfanulamin.dev · **Frontend:** https://crumb.irfanulamin.dev ([repo](https://github.com/Irfanulamin/crumb))

---

## Tech Stack

| Layer        | Technology             |
| ------------ | ---------------------- |
| Framework    | NestJS (TypeScript)    |
| Database     | MongoDB via Mongoose   |
| Auth         | JWT (httpOnly cookies) |
| Payments     | Stripe Checkout        |
| Image Upload | Cloudinary             |
| Email        | Resend                 |
| OAuth        | Google (Passport)      |
| Realtime     | Socket.IO notifications |

---

## Getting Started

**1. Clone and install**

```bash
git clone https://github.com/Irfanulamin/crumb-backend.git
cd crumb-backend
pnpm install
```

**2. Configure environment**

```bash
cp .env.example .env
# Fill in all values in .env
```

**3. Run**

```bash
# Development
pnpm run start:dev

# Production
pnpm run build
pnpm run start:prod
```

Server starts on `PORT` defined in `.env` (default: `5000`).

---

## Environment Variables

| Variable                | Description                                   |
| ----------------------- | --------------------------------------------- |
| `NODE_ENV`              | `development` or `production`                 |
| `PORT`                  | Server port                                   |
| `MONGODB_URI`           | MongoDB connection string                     |
| `JWT_SECRET`            | Secret for signing JWT tokens                 |
| `ALLOWED_ORIGIN`        | Frontend URL(s) for CORS in production; comma-separated for more than one |
| `RESET_PASSWORD_URL`    | Frontend reset password page URL              |
| `FRONTEND_URL`          | Frontend base URL (used for Stripe redirects) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name                         |
| `CLOUDINARY_API_KEY`    | Cloudinary API key                            |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret                         |
| `RESEND_API_KEY`        | Resend email API key                          |
| `STRIPE_SECRET_KEY`     | Stripe secret key                             |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret                 |
| `GOOGLE_CLIENT_ID`      | Google OAuth client ID                        |
| `GOOGLE_CLIENT_SECRET`  | Google OAuth client secret                    |
| `GOOGLE_CALLBACK_URL`   | OAuth callback, e.g. `http://localhost:5000/auth/google/callback` |

---

## Project Structure

```
src/
├── auth/                  # JWT + Google OAuth, guards, password reset
├── user/                  # User CRUD, admin controls
├── chef/ chef-profile/    # Chef profiles and dashboards
├── chef-application/      # Apply-to-become-chef flow
├── recipe/                # Recipe creation and management
├── recipe-interaction/    # Save / love interactions
├── cookbook/              # Cookbook listings
├── cookbook-purchase/     # Stripe checkout & webhook
├── follow/                # Follow chefs
├── notifications/         # Realtime notifications (Socket.IO)
├── seeds/                 # Demo accounts and the crumb-db dataset (seed-crumb-db.js)
├── services/              # Cloudinary, mail
├── common/                # Pipes, shared utilities
├── app.module.ts
└── main.ts                # Local bootstrap + Vercel serverless handler
```

---

## Roles

| Role    | Capabilities                                                              |
| ------- | ------------------------------------------------------------------------- |
| `user`  | Browse recipes, save/love, purchase cookbooks                             |
| `chef`  | All user permissions + create recipes & cookbooks, view orders & earnings |
| `admin` | Full access + user management, platform analytics                         |

---

## Key API Endpoints

| Method | Endpoint                     | Auth         | Description                             |
| ------ | ---------------------------- | ------------ | --------------------------------------- |
| POST   | `/auth/register`             | Public       | Register new user                       |
| POST   | `/auth/login`                | Public       | Login (sets httpOnly cookie)            |
| POST   | `/auth/logout`               | Public       | Clear auth cookie                       |
| POST   | `/auth/forgot-password`      | Public       | Send reset email                        |
| POST   | `/auth/reset-password`       | Public       | Reset password via token                |
| GET    | `/auth/profile`              | Auth         | Get current user profile                |
| GET    | `/recipes/all`               | Auth         | List recipes (search, filter, paginate) |
| POST   | `/recipes/create`            | Chef         | Create recipe (3 images required)       |
| DELETE | `/recipes/:id`               | Chef / Admin | Delete recipe                           |
| GET    | `/cookbooks`                 | Auth         | List cookbooks                          |
| POST   | `/cookbook-purchase/payment` | Auth         | Create Stripe checkout session          |
| POST   | `/cookbook-purchase/webhook` | Stripe       | Handle payment confirmation             |
| GET    | `/users/all`                 | Admin        | List all users                          |

---

## Demo accounts

The sign-in page offers three one-tap demo accounts (user, chef, admin). They are read-only: every write from a demo session is rejected. Their content stays out of the public catalogue, and the demo admin only sees demo accounts' users, orders and chef applications, never real people's details.

To rebuild the demo dataset in an empty `crumb-db`:

```bash
node src/seeds/seed-crumb-db.js            # preview counts
node src/seeds/seed-crumb-db.js --write    # write it
```

---

## Running Tests

```bash
pnpm run test          # Unit tests (purchase flow and rule modules)
pnpm run test:cov      # Coverage report
```
