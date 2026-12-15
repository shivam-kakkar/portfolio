# Portfolio

Next.js App Router with strict TypeScript and Tailwind CSS. The home page intentionally renders nothing.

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

The `@/*` alias points to `src/*`. shadcn/ui paths are configured in `components.json`. Theme tokens and components are deferred until the design phase. Vercel Analytics is installed but inactive.
