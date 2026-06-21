# Afrika Mayibuye Movement - Manifesto Submission Form

A full Next.js application for collecting community manifesto submissions.

## Features

- Public manifesto submission form
- Saves submissions to PostgreSQL using Prisma
- Sends each submission directly to `tebogodipalett@gmail.com` by email
- Includes the fields from the manifesto submission document
- Added optional mobile number, email, and community area fields

## Setup

```bash
npm install
cp .env.example .env
```

Update `.env` with your PostgreSQL database and Gmail app password.

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Open:

```text
http://localhost:3000/manifesto-submission
```

## Gmail Setup

Use a Gmail App Password, not the normal Gmail password.

Required environment variables:

```env
GMAIL_USER="yourgmail@gmail.com"
GMAIL_APP_PASSWORD="your-gmail-app-password"
SUBMISSION_RECEIVER_EMAIL="tebogodipalett@gmail.com"
```

## Database

Default database provider: PostgreSQL.

Main table:

```text
ManifestoSubmission
```

## Deployment

Recommended deployment:

- Vercel for hosting
- Supabase / Neon / Railway for PostgreSQL database
- Gmail SMTP or Resend for email sending
