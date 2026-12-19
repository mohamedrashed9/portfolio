# Mohamed Rashed — Portfolio

Live: https://mohamed-rashed-nine.vercel.app

A one-page portfolio built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.
It shows three projects (Bisku Market, Memories Map, Mizan), skills, experience and a CV download,
in English (`/`), Arabic, right to left (`/ar`), and Russian (`/ru`).

## Structure

The code follows Clean Architecture with one feature slice, `src/features/portfolio`:

- `domain/`: entities (`Profile`, `Project`), the repository interface and the use cases.
- `data/`: the static content in English, Arabic and Russian, and the repository that serves it.
- `presentation/`: one folder per section (hero, projects, skills, experience, contact).

## Run it

```bash
pnpm install
pnpm dev
pnpm test   # Vitest unit and component tests
```
