# Abdul Wahab — Portfolio v2

Advanced personal portfolio built with React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion.

**Live:** Deploy on Vercel (instructions below)
**GitHub:** https://github.com/abdulwahab-ali
**LinkedIn:** https://www.linkedin.com/in/abdul-wahab17

---

## Project Structure

```
wahab-advanced-portfolio/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── data/
    │   └── portfolio.json       ← ALL content lives here
    ├── types/
    │   └── portfolio.ts         ← TypeScript types
    ├── hooks/
    │   └── usePortfolio.ts      ← typed data hook
    └── components/
        ├── Navbar.tsx
        ├── Avatar.tsx
        ├── SocialLinks.tsx
        ├── HeroSection.tsx
        ├── AboutSection.tsx
        ├── SkillsSection.tsx
        ├── ServicesSection.tsx
        ├── ProjectsSection.tsx
        ├── TestimonialsSection.tsx
        ├── ContactSection.tsx
        └── Footer.tsx
```

---

## Run Locally

### Step 1 — Install Node.js
Download from https://nodejs.org (LTS version)

### Step 2 — Open in VS Code
File → Open Folder → select `wahab-advanced-portfolio`

### Step 3 — Install dependencies
Open terminal (Ctrl + `) and run:
```bash
npm install
```

### Step 4 — Start dev server
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

---

## Deploy to GitHub

```bash
git init
git add .
git commit -m "🚀 Portfolio v2 — React + TypeScript + Tailwind"
git remote add origin https://github.com/abdulwahab-ali/my-portfolio.git
git branch -M main
git push -u origin main
```

---

## Deploy to Vercel

1. Go to vercel.com → sign in with GitHub
2. Click "Add New Project"
3. Import your `my-portfolio` repository
4. Framework: **Vite** (auto-detected)
5. Click **Deploy**

Live in ~60 seconds.

---

## Edit Your Content

Everything is in `src/data/portfolio.json`.

- Change bio, tagline, location → `profile` object
- Add/remove projects → `projects` array
- Edit skills → `skills.categories`
- Update services → `services` array
- Add testimonials → `testimonials` array

Zero component changes needed.
