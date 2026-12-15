# Portfolio

Next.js App Router with strict TypeScript and Tailwind CSS. The portfolio presents experience, projects, skills and education. Update the profile in `src/app/profile.ts` and replace `public/Shivam-Kakkar-Resume.pdf` to refresh the résumé.

## Local development

Use Node.js 22 and pnpm 10.29.3.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

- `pnpm check` runs ESLint, type checking and Prettier checks.
- `pnpm format` formats the project and sorts Tailwind classes.
- `pnpm build` creates a production build. Run `pnpm start` to serve it.

The `@/*` alias points to `src/*`. shadcn/ui paths are configured in `components.json`. Theme colors live in `src/app/globals.css`. Vercel Analytics is installed but inactive.
