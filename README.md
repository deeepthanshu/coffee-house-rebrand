# Starbucks Rebrand (Coffee House)

A modern, educational reimagining of a well-known coffee brand using **Next.js 14 + Tailwind CSS**.

## 🚀 Quick Start

```bash
# 1) Extract & install deps
npm install

# 2) Start dev server
npm run dev
# visit http://localhost:3000
```

## 🧰 Stack
- Next.js 14 (Pages Router) + TypeScript
- Tailwind CSS
- Simple JSON data for the menu

## 🖼️ Swap in AI assets
Replace placeholder images in `/public` with your AI-generated logo/hero.
- `/public/logo.svg`
- `/public/hero.jpg`
- `/public/drinks/*.png`
- `/public/bakery/*.png`

## 🧩 Pages
- `/` Home (Hero + highlights)
- `/menu` Menu with category filters (Hot / Cold / Bakery)
- `/about` Brand story & sustainability
- `/contact` Contact form + map

## 🔎 SEO
Basic meta tags included in `components/Layout.tsx`.

## ☁️ Deploy
Perfect for **Vercel**. After pushing to GitHub:
- Import the repo on Vercel
- Framework: Next.js
- Build command: `next build` (default)
- Output: `.next` (default)
