# The Future Is Coming — Landing Page

Dark, techy React landing page built with Vite. Ready to deploy on Vercel in under 5 minutes.

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — lightning-fast build tool
- **CSS Modules** — scoped, component-level styling
- **Vercel** — zero-config deployment

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (hot reload)
npm run dev

# 3. Open http://localhost:5173
```

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Deploy to GitHub + Vercel

### Step 1 — Push to GitHub

```bash
# Initialize git (skip if already done)
git init
git add .
git commit -m "initial commit"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/future-landing.git
git branch -M main
git push -u origin main
```

### Step 2 — Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (or sign up free)
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel auto-detects Vite — click **Deploy**
5. Done! Your site is live at `https://your-project.vercel.app`

> Every future push to `main` auto-deploys. No config needed — `vercel.json` handles SPA routing.

---

## Project Structure

```
future-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx / .module.css
│   │   ├── Features.jsx / .module.css
│   │   ├── Technology.jsx / .module.css
│   │   ├── Contact.jsx / .module.css
│   │   └── Footer.jsx / .module.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## Customization

| What to change | Where |
|---|---|
| Brand name / logo | `Navbar.jsx`, `Footer.jsx` |
| Hero headline | `Hero.jsx` |
| Feature cards | `Features.jsx` — edit the `features` array |
| Tech metrics | `Technology.jsx` — edit the `techStack` array |
| Colors / fonts | `src/index.css` — CSS variables in `:root` |
| Page title / SEO | `index.html` |
