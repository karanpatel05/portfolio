# Karankumar Patel — Portfolio

My personal portfolio and résumé website — a one-page site showcasing who I am, my work experience, and the projects I've built.

> **Live:** _add your deployed URL here_ · **GitHub:** [@karanpatel05](https://github.com/karanpatel05) · **LinkedIn:** [karan-patel-670846190](https://www.linkedin.com/in/karan-patel-670846190)

## About me

I'm an early-career software engineer and Computer Science graduate (University of Prince Edward Island) based in Houston, TX. I build and ship full-stack web apps in Python, JavaScript/React and SQL, and build native apps in Swift. I work in version-controlled codebases, write automated tests, and use AI coding agents to implement and debug — then review and verify every change myself.

## Featured projects

- **[Automated Trading System](https://github.com/karanpatel05/Tradding-system)** — a multi-strategy automated options-trading platform. Alpaca paper-order routing (paper-locked in code) with Tastytrade market data, an async live engine with a real kill switch, a minute-bar backtester, and an operator dashboard. FastAPI + async SQLAlchemy backend, React + Vite + Recharts frontend, Docker Compose.
- **[PaperTack](https://github.com/karanpatel05/Papertack)** — a native document scanner, notebook and PDF workspace for iPhone, iPad and Mac. Swift 6 / SwiftUI, modular Swift packages, on-device OCR (EN/FR/ES), covered by Swift Testing and Simulator UI tests.

## Built with

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS v4**, **shadcn/ui**, **Magic UI** (layout), **Aceternity UI** (aurora hero, 3D-tilt cards, tracing-beam timeline)
- **motion** for animation · dark-first theme with a light/dark toggle
- Deployed on **Vercel**

## Run locally

```bash
git clone https://github.com/karanpatel05/portfolio
cd portfolio
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). All content lives in a single file — [`src/data/resume.tsx`](./src/data/resume.tsx) — so updating the site means editing that one file.

## Credits

Layout based on the open-source [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio) template (MIT), with [Aceternity UI](https://ui.aceternity.com/) components layered on top.

## License

[MIT](./LICENSE)
