# Varshini Sridhar — Software Engineer Portfolio

A production-ready personal portfolio website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP + ScrollTrigger**, **Lucide React**, and **React Three Fiber / Three.js**.

## Highlights

- **12 curated sections**: Sticky Navbar, Split-Screen Hero, About Me, Technical Skills, Experience Timeline, Featured Projects (3 completed + 1 reserved slot), Achievements & Leadership, Education, Coursework, Capabilities & Interests, Contact, and Footer.
- **Authentic assets**:
  - `public/images/profile.jpg` — Extracted directly from `Varshini Profile photo.pdf` (page 1), preserving natural appearance.
  - `public/resume.pdf` — The latest uploaded `Varshini Resume Latest(3).pdf`, served via the **Download Resume** button.
- **Verified details**:
  - Email: `varshinisridhar06@gmail.com` (`mailto:` + copy button)
  - Phone: `+91 9962160312` (`tel:`)
  - LinkedIn: `https://www.linkedin.com/in/varshinisridhar06`
  - GitHub: `https://github.com/Varshini3069`
  - LeetCode: `https://leetcode.com/u/Varshini_Sridhar/`
  - Confirmed CGPA: `8.89` (used consistently across every section)
  - No certification ID numbers exposed publicly.
- **Honest Contact Form backend (`app/api/contact/route.ts`)**:
  - Server-side validation & honeypot spam protection.
  - Supports **Resend** (`RESEND_API_KEY`) or **Web3Forms** (`WEB3FORMS_ACCESS_KEY`).
  - If neither provider is configured, it returns HTTP `503` (never fakes success) and offers a pre-filled `mailto:` button so visitors can send directly from their email client.
- **Accessibility & Motion**: Semantic HTML, WCAG AA contrast, keyboard navigation, ARIA labels, focus-visible rings, and full `prefers-reduced-motion` support.
- **SEO**: Metadata, Open Graph, Twitter cards, JSON-LD `Person` schema, `app/sitemap.ts`, and `app/robots.ts`. Canonical URLs remain configurable via `NEXT_PUBLIC_SITE_URL` until a production domain is supplied.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and configure any optional values:

```env
# Set once deployed to your real custom domain
NEXT_PUBLIC_SITE_URL=

# Optional Contact Form Email Delivery (choose one)
RESEND_API_KEY=
CONTACT_TO_EMAIL=varshinisridhar06@gmail.com
CONTACT_FROM_EMAIL=onboarding@resend.dev

WEB3FORMS_ACCESS_KEY=
```

## Production Build & Checks

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```
