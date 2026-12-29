# Avinash Kokare — Portfolio

Personal portfolio built with Next.js and TypeScript. Includes scroll-driven page stacking, an animated SVG mascot and a contact form.

## Run locally

Use Node.js 24 or newer with npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Check the project

```sh
npm run lint
npm run check
node --test tests/*.mjs
npm run build
```

## Content

- Edit the introduction, education and contact details in `app/profile.ts`.
- Edit roles and skills in `app/career.ts`.
- The contact form uses FormSubmit. Confirm the recipient email with FormSubmit before relying on delivery.
- The résumé link stays hidden until the PDF exists in `public/resume/` and `resumeApproved` is enabled in the profile.

## Deploy

Import the GitHub repository into Vercel as a Next.js project. Use the repository root as the project directory.
