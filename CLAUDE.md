@AGENTS.md

# MHAqua website — rules for Claude Code

Company website for MHAqua: catfish and tilapia farming, plus MHAqua Feed (own-brand fish feed). Structure inspired by mowi.com.

## Workflow (non-negotiable)

- NEVER run git commands of any kind. Richy reviews and commits everything himself.
- Do only what the prompt asks. If something else looks wrong, mention it — don't fix it.
- Ask before adding any npm dependency, and say why it's needed.
- Do not change config files (.claude/, .gitignore, tsconfig.json, eslint.config.mjs, next.config.ts, package.json) unless the prompt asks.
- Never read or create .env files.
- Never leave background processes running. If you start a server for testing, bind it to 127.0.0.1, stop it before you finish, and confirm the port is free.

## Stack

- Next.js 16, App Router, code in `src/`
- TypeScript strict mode
- Tailwind CSS v4: there is NO tailwind.config.ts. Brand tokens live in `src/app/globals.css` inside `@theme`.
- ESLint + Prettier

## Conventions

- Use `interface` (not `type`) for object shapes.
- Server Components by default. Add "use client" only when a component needs state, effects or browser APIs, and say why.
- Use brand tokens from `@theme` — never hard-coded hex colours.
- Use `next/link` for internal links and `next/font` for fonts.
- Accessible markup: real <button>, <a>, labels for inputs, alt text on images.

## When you finish a task

1. Run `npm run lint` and fix any issues you introduced.
2. List every file you created or changed, with one line on what changed.
