# Frontend Mentor - Social links profile solution

This is a solution to the [Social links profile challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/social-links-profile-UG32l9m6dQ). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)

  # Frontend Mentor — Social links profile

  Solution for the Frontend Mentor challenge: Social links profile  
  Live demo: [Add live URL here]

  ## Table of contents
  - [Overview](#overview)
  - [Demo](#demo)
  - [Built with](#built-with)
  - [Features](#features)
  - [Getting started](#getting-started)
  - [Project structure](#project-structure)
  - [Design decisions & notes](#design-decisions--notes)
  - [Accessibility](#accessibility)
  - [AI collaboration](#ai-collaboration)
  - [Author](#author)

  ## Overview

  This project implements the "Social links profile" challenge using React + Vite. The UI is a centered profile card containing an avatar, bio, and a list of social links. The visual design follows the provided style guide (card size, colors, typography).

  ## Demo

  Add a screenshot to `public/` and update the path below:

  ![](./public/screenshot.png)

  Live site: [Add live URL here]

  ## Built with
  - React (Vite)
  - Plain CSS with design tokens (`src/styles/variables.css`)
  - Flexbox for layout
  - Inter font (see `index.html`)

  ## Features
  - Reusable components: `Avatar`, `ProfileCard`, `SocialLinks`
  - Design tokens for consistent colors, spacing, and sizes
  - Accessible link markup and descriptive `alt` text for images
  - Mobile-first layout with a responsive card (design target: 384×611)

  ## Getting started

  Prerequisites: Node 16+ and npm

  Install and run locally:

  ```bash
  npm install
  npm run dev
  ```

  Build for production:

  ```bash
  npm run build
  npm run preview
  ```

  ## Project structure
  - `index.html` — Vite entry
  - `src/main.jsx` — React bootstrap
  - `src/App.jsx` — top-level app
  - `src/components/Avatar.jsx`
  - `src/components/ProfileCard.jsx`
  - `src/components/SocialLinks.jsx`
  - `src/styles/variables.css` — design tokens
  - `src/styles/profile.css` — card-specific styles
  - `public/` — static assets (favicon, screenshot)

  ## Design decisions & notes
  - Card sizing: implemented using `max-width` + `aspect-ratio` (keeps the 384×611 proportions while allowing scaling on small screens).
  - Avatar sizing uses CSS variables (`--avatar-*`) and an inline CSS variable from React for per-use sizing.
  - Social links render as a semantic list (`<nav><ul>…</ul></nav>`) with accessible labels and safe external link attributes.

  ## Accessibility
  - Images include `alt` text; provide descriptive alt text for real user profiles.
  - Keyboard focus managed with `:focus-visible` styles on interactive elements.
  - Ensure color contrast is checked against WCAG thresholds; tweak tokens in `src/styles/variables.css` as needed.

  ## AI collaboration

  I used an AI coding assistant to:
  - scaffold components and suggest CSS tokens,
  - verify accessible markup patterns.
  - help populate this readme

  ## Author
  - Name — [Jack Hallett]
  - Frontend Mentor — [@JackHallett95](https://www.frontendmentor.io/profile/JackHallett1995)
