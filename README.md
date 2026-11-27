# Sweet Crumbs

A boutique bakery and celebration platform built with React, Vite, Tailwind CSS, React Router, and Lucide.

## Getting started

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Use `npm run build` to create a production build and `npm run lint` to check the source.

## Current milestone

The first milestone establishes the Sweet Crumbs brand and responsive Home page. Page sections and shared UI live in `src/pages` and `src/components`; featured cake and testimonial content is kept in `src/data/home.js`. Cake inquiry links open an email draft for now. Later milestones can add the Cake Studio, Celebration Planner, gift builder, and API-backed orders without mixing them into the landing page.

React Router is configured from the start, and Tailwind CSS is connected through the Vite plugin. Most editorial styling lives in `src/App.css`, while the Tailwind entry point and global design tokens live in `src/index.css`.
