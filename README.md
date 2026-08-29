# Kashaf Junaid — AI Engineer Portfolio

A premium, responsive portfolio website for an **AI Engineer specializing in e-commerce AI automation** — RAG systems, AI agents, and LLM-powered customer experiences.

**[Live Demo](#)** · **[Contact](#contact)**

---

## About This Project

This portfolio positions its owner as an AI Engineer who builds practical, business-focused AI systems — not a generalist developer. It's built to communicate one thing within five seconds: *who I am, who I help, what I build, and why it matters.*

Design direction: minimal, technical, premium — inspired by Linear, Vercel, and modern AI startup sites. Dark navy/near-black palette with a sky-blue accent, Space Grotesk + Poppins + Inter typography, and restrained motion (no flashy gimmicks, no fake skill percentages, no invented testimonials).

## Features

- **Animated hero** with a live AI system architecture diagram (Customer → AI Assistant → RAG/Knowledge Base → AI Agent → Product DB → Recommendation)
- **Subtle node-network canvas background** representing AI infrastructure
- **Sticky navbar** with scroll-spy active-section indicator and sliding pill
- **Scroll progress bar** and **back-to-top button**
- **Custom cursor** on desktop (auto-disabled on touch devices)
- **Scroll-reveal animations** via IntersectionObserver
- **Animated statistics counters**
- **Filterable project grid** (All / RAG / AI Agents / E-commerce AI / LLM Apps)
- **Categorized tech stack** shown as badges — no fabricated skill percentages
- **Honest testimonials section** — placeholder copy until real client feedback exists
- **Working contact form UI** (front-end only — needs a backend/service to actually send messages)
- **Fully responsive** from 320px to 1920px+
- **Reduced-motion support** and keyboard-accessible focus states

## Tech Stack

This build is intentionally dependency-free so it runs anywhere with zero setup:

- **HTML5** — semantic structure
- **CSS3** — custom properties, Grid/Flexbox, no framework
- **Vanilla JavaScript (ES6+)** — no libraries, no build step
- **Google Fonts** — Space Grotesk, Poppins, Inter

> **Note:** The original spec called for Next.js + TypeScript + Tailwind + Framer Motion. This version ships as plain HTML/CSS/JS for zero-friction hosting (just open `index.html` — no `npm install`, no build). See [Porting to Next.js](#porting-to-nextjs) below if you want the React/TypeScript version.

## Project Structure

```
ai-portfolio/
├── index.html      # Page structure + all styles (single <style> block)
├── app.js           # All interactivity, animation, and content data
└── README.md
```

Content (projects, tech stack, solutions, timeline, certifications) lives as JavaScript data arrays at the top of `app.js` — edit those arrays to update copy without touching HTML.

## Getting Started

No build tools required.

```bash
# Clone the repo
git clone https://github.com/your-username/ai-portfolio.git
cd ai-portfolio

# Open directly in a browser
open index.html      # macOS
start index.html      # Windows
xdg-open index.html   # Linux
```

Or serve it locally (recommended, avoids any file:// quirks):

```bash
# Python
python3 -m http.server 3000

# Node
npx serve .
```

Then visit `http://localhost:3000`.

## Customizing Content

All editable content lives in `app.js`, grouped by section:

| Section | Variable |
|---|---|
| Hero architecture diagram | `archSteps` |
| About / identity roles | `identities` |
| Solutions cards | `solutions` |
| Tech stack | `stack` |
| Featured projects | `projects` |
| Process steps | `processSteps` |
| Why work with me | `whyItems` |
| Experience timeline | `timelineData` |
| Certifications | `certs` |

Update the contact links (email, LinkedIn, GitHub, WhatsApp) and the resume button directly in `index.html`.

## Deployment

### GitHub Pages
1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Set source to the `main` branch, root folder.
4. Your site will be live at `https://your-username.github.io/ai-portfolio`.

### Netlify / Vercel
Drag and drop the folder, or connect the repo — no build command needed since there's no bundler.

## Porting to Next.js

If you want the React/TypeScript/Tailwind/Framer Motion version described in the original spec, the recommended component split is:

```
app/
  page.tsx
  layout.tsx
  globals.css
components/
  Navbar.tsx
  Hero.tsx
  About.tsx
  Solutions.tsx
  TechStack.tsx
  Projects.tsx
  Process.tsx
  Experience.tsx
  Certifications.tsx
  Testimonials.tsx
  Contact.tsx
  Footer.tsx
data/
  projects.ts
  skills.ts
  services.ts
```

Each data array in `app.js` maps directly to one file under `data/`.

## Roadmap

- [ ] Connect contact form to a backend or form service (e.g. Formspree, Resend)
- [ ] Add real project screenshots/GIFs to replace placeholder visuals
- [ ] Wire up real GitHub/live-demo links per project
- [ ] Add resume PDF and link the download button
- [ ] Replace testimonial placeholder with real client feedback
- [ ] Optional: port to Next.js + TypeScript + Tailwind + Framer Motion

## Contact

- **Email:** hello@kashafjunaid.dev
- **LinkedIn:** [linkedin.com/in/kashaf-junaid](https://linkedin.com)
- **GitHub:** [github.com/kashaf-junaid](https://github.com)
- **WhatsApp:** available on request

## License

This project is open for personal portfolio use. If you fork it for your own portfolio, please swap out the content and branding.

---

<p align="center">© 2026 Kashaf Junaid. Built with intent, not hype.</p>
