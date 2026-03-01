# Technical Founder Portfolio UI/UX Brief

## 1. Objective
Design a high-authority portfolio experience that positions Paschal Okafor as a:
- Systems Architect
- Product Engineer
- Infrastructure Builder
- Technical Founder

This should not look like a generic developer portfolio. It should communicate production-grade engineering depth in under 10 seconds.

## 2. Brand Positioning
Primary positioning statement:

`I architect and build scalable digital platforms across fintech, logistics, procurement, streaming, and Web3.`

Messaging principles:
- Systems over features
- Scalability over cosmetic complexity
- Product impact over tech keyword stuffing
- Clarity, confidence, and technical depth

## 3. V1 Scope (Design Now)
Design these pages in V1:
1. Home
2. Projects
3. Case Study Template
4. About
5. Contact

V2 (optional, not blocking V1):
1. Architecture
2. Insights/Blog

## 4. Home Page IA (Exact Section Order)
1. Sticky Navigation
2. Hero
3. Credibility Strip
4. Featured Case Studies
5. Systems Philosophy
6. Technical Expertise
7. Impact Metrics
8. Testimonials / Peer Validation
9. Final CTA + Footer

## 5. Layout System
Global layout rules:
- Max content width: `1200px`
- Desktop grid: `12 columns`
- Tablet grid: `8 columns`
- Mobile grid: `4 columns`
- Section spacing: `96px` desktop, `64px` tablet, `48px` mobile
- Card radius: `16px`
- Border: `1px solid rgba(255,179,0,0.22)`
- Surface style: layered dark panels with controlled amber glow accents

## 6. Visual Direction (Dark + Glowing Yellow/Orange)
Design tokens:
- `bg.base`: `#0A0B0D`
- `bg.surface`: `#111317`
- `bg.elevated`: `#171A20`
- `text.primary`: `#F5F7FA`
- `text.secondary`: `#A9B0BC`
- `brand.primary`: `#FFB300`
- `brand.secondary`: `#FF8A00`
- `brand.glow`: `#FFC14D`
- `state.success`: `#22C55E`
- `state.error`: `#EF4444`

Glow strategy:
- Use glow for primary CTA, focused cards, and key indicators only
- Primary CTA shadow: `0 0 24px rgba(255,179,0,0.35)`
- Hover glow: `0 0 36px rgba(255,138,0,0.45)`
- Avoid over-glow and keep readability first

## 7. Typography and UI Tone
Tone:
- Precise
- Modern
- Technical
- Premium

Type direction:
- Strong display face for headlines
- Highly readable sans-serif for body
- Optional monospace for system labels, tags, and architecture snippets

## 8. Components and Interaction Model
Required components:
1. Navbar (sticky)
2. Hero CTA group
3. Section headers
4. Project/case study cards
5. Tech stack chips
6. Filter pills (Projects page)
7. Metrics tiles
8. Testimonial cards
9. Contact form fields + submit states
10. Footer

Buttons:
- Primary (gradient fill, glow on hover)
- Secondary (dark surface, amber border)
- Tertiary (text button with underline sweep)

Button states:
- Default
- Hover
- Focus-visible
- Active
- Disabled
- Loading

## 9. Motion System
Required motion characteristics:
- Sleek and purposeful
- Ease-in/ease-out defaults
- Subtle bounce micro-interactions
- Fade and swipe entrances

Timing:
- Fast: `180ms`
- Standard: `280ms`
- Emphasis: `420ms`

Easing:
- Default: `ease-in-out`
- Smooth enter: `cubic-bezier(0.22, 1, 0.36, 1)`
- Bounce: restrained spring behavior, low amplitude

Animation patterns:
1. Fade-in-up on section reveal
2. Swipe-into-focus for cards in viewport
3. Soft bounce on CTA/icon hover
4. Low-frequency glow pulse on primary CTA
5. Staggered reveal for metrics and project cards
6. Page transitions: quick cross-fade with slight Y shift

Accessibility:
- Respect `prefers-reduced-motion`
- Keep motion non-blocking and non-distracting

## 10. Project and Case Study UX Requirements
Project card must include:
- Project name
- 1-2 line description
- Tech stack
- Screenshot/preview
- Actions: `Live`, `GitHub`, `Case Study`

Case Study page structure (exact):
1. Problem Statement
2. Business Context
3. Architecture Overview (diagram area)
4. Stack and Key Decisions
5. Challenges and Tradeoffs
6. Results and Metrics
7. Visual Proof (screenshots)
8. Lessons Learned + Next Iteration

## 11. About and Contact UX Requirements
About page sections:
1. Professional Summary
2. Engineering Philosophy
3. Systems Thinking Approach
4. Technical Timeline
5. Core Capabilities
6. Mission

Contact page sections:
1. Contact headline + short intro
2. Direct channels (Email, LinkedIn, GitHub, X/Twitter optional)
3. Form (name, email, message)
4. Optional scheduling block (Calendly)

## 12. Technical Architecture Constraints for Design Decisions
Target implementation stack:
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- Vercel deployment
- Optional data layer: MDX/CMS/Supabase

Rendering model:
- Home: SSG
- Projects: ISR
- Case Studies: SSG/ISR
- Contact: serverless API route

Design implication:
- Build reusable component patterns
- Keep interactions performant and mobile-safe
- Prioritize fast load and smooth animation

## 13. Designer Deliverables (Must Provide)
1. Sitemap + page flow
2. Low-fi wireframes (desktop + mobile)
3. High-fi screens for all V1 pages
4. Design tokens (colors, type, spacing, shadows, radius)
5. Component library + states
6. Motion specification sheet (trigger, easing, duration, distance)
7. Clickable prototype (hero, cards, transitions, contact)
8. Handoff package mapped to Next.js components

## 14. Acceptance Criteria
The design is accepted when:
1. It clearly communicates technical founder positioning within first viewport
2. Home page follows defined section order and hierarchy
3. Color system is dark with amber/orange glow accents, not noisy
4. Motion system includes fade, swipe, ease-in-out, and subtle bounce
5. All core button and component states are defined
6. Mobile layout is fully responsive and readable
7. Case study template is structured for architecture storytelling
8. Deliverables include token sheet + component and motion specs

## 15. Build-Ready Handoff Note
UI will be implemented as reusable Next.js components and can be migrated from static HTML patterns into App Router sections without redesign. Design should keep structure modular and component-driven.
