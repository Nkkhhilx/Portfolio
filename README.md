# AI Portfolio

An AI-powered interactive portfolio for [Nikhil Dhiman](https://github.com/Nkkhhilx) — a conversational interface where visitors can ask about projects, skills, experience, personality, and more.

## Live Demo

[Deployed on Vercel](https://yourdomain.com)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router, Static Export) |
| **Language** | TypeScript 5 |
| **UI Library** | React 19 |
| **Animations** | Framer Motion 12 |
| **Styling** | Tailwind CSS 4 |
| **Icons** | Lucide React |
| **Linting** | ESLint 9 + `eslint-config-next` |
| **Deployment** | Vercel |

## Architecture

```
ai-portfolio/
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout + metadata (SEO, robots)
│   ├── page.tsx              # Entry point (Loader → PortfolioShell)
│   ├── globals.css           # Tailwind + custom theme tokens
│   ├── robots.ts             # Dynamic robots.txt
│   └── sitemap.ts            # Dynamic sitemap.xml
├── components/
│   ├── chat/                 # Chat interface
│   │   ├── analysis-indicator.tsx   # Animated phase indicators
│   │   ├── analysis-report.tsx      # Full personality dossier
│   │   ├── analysis-sequence.tsx    # Overlay for analysis flow
│   │   ├── chat-input.tsx           # Textarea + submit
│   │   ├── chat-panel.tsx           # Main chat state machine
│   │   ├── message-list.tsx         # Message rendering + animations
│   │   ├── response-renderer.tsx    # 10 composition layouts
│   │   ├── suggested-prompts.tsx    # Starter prompt buttons
│   │   └── typing-indicator.tsx     # AI system state animation
│   ├── layout/
│   │   ├── portfolio-shell.tsx      # App wrapper + analysis orchestrator
│   │   └── sidebar.tsx              # Profile info + social links
│   └── ui/
│       ├── loader.tsx               # Initial page load animation
│       └── status-indicator.tsx     # Availability badge
├── data/
│   └── portfolio.ts                 # Single source of truth for all profile data
├── lib/
│   ├── chat-responses.ts            # Response builder engine
│   ├── intent-detector.ts           # Keyword-based intent classification
│   └── utils.ts                     # cn() utility (clsx + tailwind-merge)
└── public/                          # Static assets
```

## How It Works

### Intent Detection Algorithm

The chat uses a **two-tier keyword scoring system** to classify user queries:

**Tier 1 — Synthesis Rules** (`lib/intent-detector.ts`)
- 20+ predefined intents (e.g., `hire-pitch`, `weaknesses`, `startup-fit`, `pressure`)
- Each intent has a list of keyword phrases and a `minScore` threshold
- The algorithm iterates through patterns, counts keyword matches, and returns the first intent that meets the threshold
- If no synthesis intent matches, it checks against a blocklist of irrelevant topics

**Tier 2 — Response Rules** (`lib/chat-responses.ts`)
- 8 category rules (projects, skills, soft-skills, education, certifications, contact, about, goals)
- Uses direct keyword matching via `String.includes()`
- Rules are ordered by specificity — narrower rules (like `soft-skills`) are placed before broader ones (like `skills`) to prevent false matches
- First-match-wins strategy

### Response Composition Engine

Each response type maps to a **distinct visual composition** in `response-renderer.tsx`:

| Composition | Used For | Layout Style |
|------------|----------|-------------|
| `editorial` | About / Bio | Large typographic title + prose paragraphs |
| `modular` | Technical Skills | Tag cloud / pill grid |
| `showcase` | Projects | Card-based project list |
| `metadata` | Contact | Key-value rows with icons |
| `dossier` | Education / Certifications | Numbered entries with metadata |
| `mission` | Goals / Objective | Centered title + bordered content blocks |
| `attributes` | Soft Skills | 2-column pill grid |
| `pitch` | Synthesis answers | Editorial-style persuasive paragraphs |
| `rejection` | Irrelevant queries | Minimal fallback text |
| `fallback` | Unmatched queries | Generic help text |

### Personality Analysis Flow

The "Run Personality Scan" button triggers a **simulated 6-phase analysis**:
1. Initializing Profile Scan
2. Analyzing Behavioral Patterns
3. Mapping Technical Focus
4. Reconstructing Developer Identity
5. Detecting Cognitive Traits
6. Generating Final Analysis

Each phase is animated with staggered indicators, followed by a completion screen and an expandable full analysis report modal.

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Updating Portfolio Data

All profile information lives in a single file: `data/portfolio.ts`. To update your info:

- **`profile`** — Name, title, intro, email, phone, location
- **`socials`** — Social links (label + href)
- **`suggestedPrompts`** — Chat starter prompts
- **`resumeProfile`** — Objective, education, projects, hard/soft skills, certifications

## SEO

- `app/layout.tsx` — Metadata (title, description, OpenGraph, robots)
- `app/robots.txt` — Allows all crawlers
- `app/sitemap.xml` — Auto-generated sitemap

Replace `yourdomain.com` in `app/sitemap.ts` with your actual domain before deploying.

## License

Private — all rights reserved.
