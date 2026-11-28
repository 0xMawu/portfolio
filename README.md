# 0xMawu — Portfolio

Personal portfolio of Mawuenam Anyawoe: a software developer and KNUST Computer Science student
working on AI/ML systems and automation.

## Stack

- [TanStack Start](https://tanstack.com/start) (file-based routing, SSR) on [Vite](https://vite.dev)
- React 19 + TypeScript
- Tailwind CSS v4 (design tokens live in `src/styles.css`) with shadcn/ui primitives
- [motion](https://motion.dev) for scroll-driven animation, `simple-icons` for the toolkit rail
- [Nitro](https://nitro.build) for production builds, [Bun](https://bun.sh) for installs

## Getting started

```sh
bun install
bun run dev      # http://localhost:3000
```

| Script          | What it does                          |
| --------------- | ------------------------------------- |
| `bun run dev`   | Start the dev server                  |
| `bun run build` | Production build (output in `.output`) |
| `bun run preview` | Preview the production build        |
| `bun run lint`  | ESLint                                |
| `bun run format` | Prettier                             |

## Project layout

```
public/                 favicon, robots.txt, and the CV PDF (see below)
src/
  assets/               project cover images
  components/           one file per page section (Hero, About, Projects, …) + ui/ (shadcn)
  hooks/                use-rail (toolkit auto-scroll), use-mobile
  lib/portfolio.ts      all page content: projects, experience, links, toolkit
  routes/               __root.tsx (document shell) and index.tsx (the page)
  styles.css            Tailwind v4 entry + the whole visual design
```

## Editing content

Everything you read on the page comes from `src/lib/portfolio.ts`. Add a project there and drop its
cover image into `src/assets/`.


## Deploying

`bun run build` uses Nitro, which picks the deployment target automatically (Vercel, Netlify,
Cloudflare, or a Node server). To pin one, pass a preset in `vite.config.ts`, e.g.
`nitro({ preset: "vercel" })`.
