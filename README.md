# Nintendo Switch Landing Page

A static promotional landing page concept for the Nintendo Switch, built with HTML, CSS, and vanilla JavaScript.

## Features

- Hero section introducing the console
- Product and feature overview
- Interactive feature cards with hover, keyboard-focus, and touch-toggle states
- Scroll-triggered section reveals using Intersection Observer
- Smooth back-to-top control
- Responsive layout and image-led presentation

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Intersection Observer API

## Getting Started

No dependencies or build tools are required.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Project Structure

```text
nintendo-landing-page/
├── assets/
├── index.html
├── script.js
└── style.css
```

## Scope

This is a front-end landing-page concept. The email field and promotional copy are presentation elements; there is no newsletter service, checkout, or Nintendo account integration.

## Continuous Integration

GitHub Actions runs `node --check script.js` on pull requests and pushes to `main`. The visual behavior should still be checked in desktop and touch browsers.
