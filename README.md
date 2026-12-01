# bendalessandro.com

Personal portfolio site, built with [Astro](https://docs.astro.build) and [Tailwind CSS](https://tailwindcss.com/docs).

## Commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the production site to `./dist/`      |
| `npm run preview` | Serve the production build locally          |

## Layout

- `src/pages/` — one file per route
- `src/layouts/` — shared page shells
- `src/styles/global.css` — Tailwind entry point
- `public/` — copied as-is to the site root (includes `CNAME` for the custom domain)
