# Taksh Studio

A Next.js application for collecting client project briefs. The workflow takes a client through a structured form and includes PDF generation for the submitted brief.

[View website](https://taksh-studio.vercel.app)

## Structure

- `app/form/` — client brief form.
- `app/actions/` and `app/api/` — submission and PDF generation routes.
- `lib/pdf/` — PDF generation helpers.
- `supabase/` — database-related assets.

## Local development

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Configure the required Supabase environment variables for database functionality. Keep credentials and real client information out of Git.

The codebase uses Next.js, TypeScript and Supabase. This is a software engineering project focused on form workflows and document automation.
