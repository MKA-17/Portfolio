# Portfolio (Next.js)

Personal portfolio site built with **Next.js (App Router)** + **Tailwind CSS**, with:

- Projects stored in **MongoDB (Mongoose)**
- Project images uploaded to **Firebase Storage**
- Contact form email via **Nodemailer (Gmail app password)**
- Resume download endpoint serving `public/resume.pdf`

## Demo / Pages

- `/` Home (Hero, About, Work Experience, Projects, Contact)
- `/project/create` Admin page to create and rank projects

## Tech Stack

- **Next.js 14** / React 18
- **Tailwind CSS**
- **MongoDB + Mongoose**
- **Firebase (storage)**
- **Nodemailer (SMTP)**

## Getting Started

Install dependencies:

```bash
npm ci
```

Run locally:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Environment Variables

Create a `.env.local` in the project root:

```bash
# Mongo
MONGODB_URI="mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority"

# Admin password for /api/project and /api/project/[id]
PASSWORD="your-admin-password"

# Contact email (Gmail SMTP)
GMAIL_ACCOUNT="youraddress@gmail.com"
GMAIL_APP_PASSWORD="your-google-app-password"
# Optional override for where the form sends mail
CONTACT_TO_EMAIL="you@domain.com"

# Firebase (used by src/utils/firebase.js)
NEXT_PUBLIC_FIREBASE_API_KEY=""
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=""
NEXT_PUBLIC_FIREBASE_PROJECT_ID=""
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=""
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=""
NEXT_PUBLIC_FIREBASE_APP_ID=""
```

Notes:

- **Gmail** requires an **App Password** (not your normal password).
- `PASSWORD` is checked by the project create/update/delete API routes.

## API Routes

- `GET /api/project` – list projects (sorted by `rank`)
- `POST /api/project` – create a project (requires `password`)
- `PUT /api/project/[id]` – update project rank (requires `password`)
- `DELETE /api/project/[id]` – delete a project (requires `password`)
- `POST /api/contact` – send contact email
- `GET /api/resume` – download `resume.pdf`

## Project Data

Projects are stored in MongoDB and typically include:

- `title`
- `description`
- `image` (Firebase Storage URL)
- `url` (optional)
- `techStack` (array of strings)
- `rank` (number)

## Deployment

This is a standard Next.js app and can be deployed to Vercel, Render, etc.

- Ensure environment variables are configured in your hosting provider.
- The contact endpoint runs on Node.js runtime (SMTP via Nodemailer).

