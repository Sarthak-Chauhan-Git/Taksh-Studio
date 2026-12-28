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

## PDF files and privacy

`Taksh_Studio_Client_brief_form.pdf` is the required blank template used by `lib/pdf/generateClientBriefPdf.ts`. Keep the template separate from generated outputs. Save generated client briefs outside the repository or under a local ignored `tmp_generated_*.pdf` name, and never commit real client information.

A previously tracked temporary PDF requires a separate review. Adding an ignore rule prevents new matching files from being added accidentally; it does not untrack existing files or erase Git history. If a reviewed file contains personal information, remove access and assess historical exposure before distributing the repository.
