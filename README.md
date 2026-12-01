# jeckdevl Portfolio

> Personal developer portfolio showcasing my background, technical skills, and web development journey.

**Live Demo:** [https://jeckporto.vercel.app/](https://jeckporto.vercel.app/)

Built with React, Vite, and Tailwind CSS, this portfolio features a dark minimalist theme paired with smooth Framer Motion animations, interactive sound effects, and a scroll-synced cursor-drawing effect.

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)

## Features

- **Modern Dark Interface:** Glassmorphism cards, custom typography, and responsive navigation across desktop and mobile devices.
- **Interactive Motion & Audio:** Smooth reveal transitions, scroll progress indicator, marquee tickers, and toggleable UI sound effects.
- **Scroll-Synced Cursor Drawing:** Custom cursor trail and particle shockwave effects with reduced-motion accessibility support.
- **Direct Email Contact:** Integrated contact form that prepares and opens a pre-filled email draft directly in the visitor's default mail client.
- **Centralized Content:** All personal details, skills, and links are managed cleanly in `src/data/profile.js`.

## Getting Started

### Prerequisites

- Node.js (v20 or newer recommended)
- npm

### Installation & Local Development

```bash
git clone https://github.com/jeckdevL/jeckporto.git
cd jeckporto
npm install
npm run dev
```

Open `http://localhost:5173` in your browser to view the application.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Bundle the production build into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint source files using Oxlint |

## Project Structure

```text
├── public/               # Static assets, logo, and SEO files
└── src/
    ├── assets/styles/    # Global CSS and cursor animation styles
    ├── components/
    │   ├── layout/       # Navbar and Footer
    │   └── ui/           # Reusable UI components & ContactForm
    ├── data/             # Portfolio profile data (profile.js)
    ├── lib/              # Animation & audio utilities
    ├── pages/            # Route pages (Home, Games, Block Blast, Ludo)
    ├── sections/         # Hero, About, Skills, Initiatives, and Contact sections
    ├── App.jsx           # Main router and global effects
    └── main.jsx          # Entry point
```

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS 4
- **Animations:** Motion (Framer Motion)
- **Icons:** Lucide React
- **Routing:** React Router DOM 7

---

Built by [Muhammad Isman Dzaky Ramadhian (jeckdevl)](https://github.com/jeckdevL)