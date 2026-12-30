# jonathankerth.com

My portfolio site: who I am, my resume, and [Toffee Links](https://www.toffeelinks.app/), the Everton transfer-rumour tracker I co-own and built.

**Live at [jonathankerth.com](https://www.jonathankerth.com)**

![Preview card for jonathankerth.com](public/og-image.png)

## Built with

- [Next.js](https://nextjs.org/) (Pages Router) and React
- [Tailwind CSS](https://tailwindcss.com/), with light and dark themes
- [Framer Motion](https://motion.dev/) for the hero and menu animations
- Hosted on [Vercel](https://vercel.com/), which deploys every push to `main`

## How it works

- **One page.** The content and sections live in `src/pages/index.jsx`, with shared components in `src/components`.
- **No theme flicker.** A small inline script in `src/pages/_document.js` sets the theme before the first paint.
- **Smooth scrolling.** No JavaScript runs on each scroll frame. The progress bar is a CSS scroll-driven animation, and the navbar highlight and back-to-top button use `IntersectionObserver`.

- **One source for my resume.** It's a plain HTML page in `public/resume`. A pre-commit hook turns it into the PDF and the homepage preview, and stops the commit if it runs past one page.

## Run it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run resume` | Rebuild the resume PDF and preview |

## Contact

[LinkedIn](https://www.linkedin.com/in/jonathankerth) · [GitHub](https://github.com/jonathankerth)
