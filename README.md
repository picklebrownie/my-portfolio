# Kayla Brown portfolio

Personal portfolio built with Next.js, React, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
- `npm run typecheck` — generate Next.js types and run `tsc --noEmit`
- `npm run format` — format the repo with Prettier

## Contact form

The `/contact` page validates submissions in `/api/contact` and sends them with [Resend](https://resend.com/) to `this.browniedev@gmail.com`.

Set these on the Vercel project:

- `RESEND_API_KEY` — required for the form to send
- `CONTACT_FROM_EMAIL` — optional; defaults to `Portfolio Contact <onboarding@resend.dev>`

The page also keeps a direct `mailto:this.browniedev@gmail.com` link if the form cannot send.

## Deploy

This app is deployed on Vercel. Connect the GitHub repository and use the default Next.js build settings.
