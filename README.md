![sumitsharma.pro](src/app/opengraph-image.png)

# sumitsharma.pro

The source for my personal site: projects, case studies, writing and the tools I use. The code is MIT licensed, so you're welcome to fork it and build your own.

**[sumitsharma.pro](https://sumitsharma.pro)**

## What's in it

- **Three looks.** Paper, Blueprint and Night, switched with one button and remembered per visitor.
- **A dithered sky.** An animated [Paper Shaders](https://shaders.paper.design) background that pauses off-screen, in hidden tabs and for reduced motion.
- **Projects as a list or a grid.** Each project is marked as a case study on the site or a live site that opens in a new tab, with hover and tap previews.
- **Case studies** for Glyph, Glaze and Slate.
- **Writing** from local posts edited with [Keystatic](https://keystatic.com), plus links to posts on Medium.
- **GitHub activity** drawn from a saved snapshot, with a small snake game on top.
- **Accessible by default.** Keyboard focus rings, a skip link, screen-reader labels, and reduced-motion support throughout.

## Built with

- [Next.js 14](https://nextjs.org) (App Router), React 18 and TypeScript
- CSS Modules and [Tailwind CSS](https://tailwindcss.com)
- [Motion](https://motion.dev) and [next-themes](https://github.com/pacocoursey/next-themes)
- [Paper Shaders](https://shaders.paper.design) for the sky
- [Keystatic](https://keystatic.com) for blog posts
- [Vercel Analytics](https://vercel.com/analytics), and [Abacus](https://abacus.jasoncameron.dev) for the visitor count

## Run it

You need Node.js 18.17 or later.

```bash
git clone https://github.com/sumitttt4/sumit-pfp.git
cd sumit-pfp
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |

No environment variables are needed. The "Last updated" date in the footer is set at build time.

## Where things are

```
src/
  app/                 Pages: home, projects, case studies, blog, about, craft
  components/quiet/    The site's components and CSS Modules
  data/
    profile.ts         Name, links, résumé and experience
    quiet.ts           Projects, featured and all
    blog.ts            Blog posts list
    medium-posts.json  Posts that link out to Medium
    github-contributions.json  Snapshot behind the activity graph
  lib/                 Scroll reveal, snake game, share-image helper
public/
  previews/            Project screenshots (see SOURCES.md)
  brands/, logos/      Project and tool logos
keystatic.config.ts    Blog post schema
```

## Make it yours

1. Put your name, links and experience in `src/data/profile.ts`.
2. List your projects in `src/data/quiet.ts`. Add `detail: '/projects/your-slug'` to link a project to a case study instead of its live site, and add a page for it under `src/app/projects/`.
3. Replace `public/avatar.jpg`, the screenshots in `public/previews/` and the logos in `public/brands/`.
4. Write posts at http://localhost:3000/keystatic while the dev server runs, or edit `src/data/blog.ts` and `src/data/medium-posts.json`.
5. Change or remove the visitor count in `src/components/quiet/VisitorCount.tsx`. It counts visits under my domain.
6. Update the activity snapshot in `src/data/github-contributions.json`, or remove the Activity section from `src/app/page.tsx`.

Please don't publish my writing, photos or projects as your own.

## Deploy

It's a standard Next.js app, so it deploys to [Vercel](https://vercel.com) or any host that runs Next.js, with no extra setup.

## License

The code is released under the [MIT License](LICENSE).

The MIT License doesn't cover:

- **My content:** the writing, about text, résumé, photos and avatar.
- **Project screenshots and logos:** those in `public/previews/`, `public/brands/` and `public/projects/` show my own and other people's products.
- **Third-party logos:** those in `public/logos/` belong to their owners and are used only to show tools I use.
- **Fonts:** the fonts in `src/app/fonts/` are free fonts under the [SIL Open Font License 1.1](https://openfontlicense.org): Figtree, Manrope, Noto Sans Devanagari, Geist, Geist Mono and Reenie Beanie. Each license file is next to its font. Geist and Geist Mono share `Geist-LICENSE.txt`.
