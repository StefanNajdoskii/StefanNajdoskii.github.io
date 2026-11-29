# stefannajdoskii.github.io

My personal portfolio and blog, built with [Astro](https://astro.build) and published on GitHub Pages.

**Live site:** https://stefannajdoskii.github.io

## What's on it

- **About:** a short story and the skills I use, each linked to the project that uses it
- **Projects:** Scrub, FinTrack, Rent-a-Car MK and PixelCapture, with how I built each one
- **Contact:** email, LinkedIn, GitHub and my CV
- **Blog:** posts written in Markdown

The page has a light and a dark theme that follows your device setting, and a menu for phones.

## Tech stack

- Astro 7, static output, no client framework
- Plain CSS with custom properties for the themes
- TypeScript for the small amount of page script
- Content collections for the blog
- GitHub Actions for building and deploying

## Project structure

```
.
├── .github/workflows/deploy.yml   Build and deploy to GitHub Pages
├── public/                        Files copied as they are
│   ├── img/                       Portrait and project screenshots
│   ├── favicon.svg
│   └── Stefan_Najdoski_CV.pdf
├── src/
│   ├── components/                One component per section (Header, Hero, About, ...)
│   ├── content/blog/              Blog posts, one Markdown file each
│   ├── data/                      Site details, projects and skills
│   ├── layouts/BaseLayout.astro   HTML head, meta tags, fonts
│   ├── pages/index.astro          The page itself
│   ├── scripts/site.ts            Theme toggle, phone menu, nav highlight
│   ├── styles/global.css          All styles
│   └── content.config.ts          Blog post schema
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Running it locally
 
Requires Node.js 22 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # builds to ./dist
npm run preview   # serves the built site
```

## Adding a blog post

Create a new file in `src/content/blog/`, for example `my-new-post.md`:

```markdown
---
title: My new post
description: One line that shows on the card before it is opened.
date: 2026-12-01
---

The text of the post, in Markdown.
```

Push to `main` and the post appears on the site within a couple of minutes. Add `draft: true` to keep a post hidden.

## Editing projects or details

- Projects: `src/data/projects.ts`
- Skills: `src/data/skills.ts`
- Email, links, CV and availability: `src/data/site.ts`

## Contact 

- Email: najdoski.stefan@uklo.edu.mk
- LinkedIn: [stefan-najdoski-7a055a2b4](https://www.linkedin.com/in/stefan-najdoski-7a055a2b4/)
- GitHub: [StefanNajdoskii](https://github.com/StefanNajdoskii)
