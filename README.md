# Amara Okafor for Mayor — Brookhaven

A single-page campaign website built with HTML, CSS, and vanilla JavaScript. This is a fictional sample/portfolio site created for demonstration purposes only.

![Site preview](assets/screenshot.jpg)

## Overview

The site includes a hero section, candidate bio, platform/issues grid, community endorsements, a get-involved sign-up form, and a contact section — all wrapped in a responsive layout with a mobile-friendly navigation menu.

## Tech Stack

- HTML5
- CSS3 (custom properties, responsive layout)
- Vanilla JavaScript (no frameworks or build tools)

## Project Structure

```
.
├── index.html
├── style.css
├── script.js
└── assets/
    └── screenshot.jpg
```

## Features

- Responsive layout that adapts across desktop, tablet, and mobile breakpoints
- Animated hamburger menu for mobile navigation
- Menu closes automatically on link click, outside click, Escape key, or window resize back to desktop width
- Accessible nav toggle with `aria-expanded` and `aria-label` updates
- Sign-up and contact forms (front-end only, no backend wired up)

## Getting Started

No build step required. Clone the repo and open `index.html` directly in a browser, or serve it locally:

```bash
# Using Python
python3 -m http.server

# Using Node
npx serve
```

Then visit `http://localhost:8000` (or whichever port your server uses).

## Disclaimer

This is a sample/portfolio website created for demonstration purposes only. Amara Okafor, Brookhaven, and all content shown are fictional and not affiliated with any real candidate, campaign, or election. Photos are stock placeholders.
