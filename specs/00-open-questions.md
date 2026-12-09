# 00 — Decisions, Open Items and Backlog

This file is the only list of product decisions, open items and deferred work.
Each value lives in one code location. The "Location" column names it.

## Decided

| ID | Decision | Location |
|----|----------|----------|
| D-01 | Brand: `DevCult`. Legal entity: `Developer Culture OÜ`. | `src/config/site.ts` |
| D-02 | Staging URL: `https://staging.devcult.io`. Production later: `https://devcult.io`. Staging blocks crawlers with `robots.txt`. | `src/config/site.ts`, `public/robots.txt` |
| D-03 | Booking: `https://cal.com/tripleight/25min` (25-minute call). | `src/config/site.ts` |
| D-04 | Contact email: `hi@devcult.io`. The legal page also uses it. | `src/config/site.ts` |
| D-05 | Team: Denis Pisarev, "Technical Founder", with photo, LinkedIn and GitHub links. | `src/content/team.yaml` |
| D-06 | Analytics: self-hosted Umami at `https://anal.devcult.io/script.js`, with a new website entry for this site. No cookies, no consent banner. | Repository variables (04 §2) |
| D-07 | Hosting: GitHub Pages from this repository, deployed by GitHub Actions. The custom domain is set in the repository Pages settings. A `CNAME` file is not used: GitHub ignores it for Actions deployments. | `.github/workflows/deploy.yml` |
| D-08 | Accent color `#f47f34`. Logo: the DevCult mark. Display font: Coconat. | `src/styles/tokens.css`, `src/assets/` |
| D-09 | Third-party product names may appear in copy. | — |
| D-10 | Section 4 is "Software Factory architecture". Landing copy uses "Software Factory" for the earlier "Harness". | `03` |
| D-11 | AI privacy, security and ethics is a secondary value: one hero line and one section. | `03` §2.5 |
| D-12 | Staging ships the landing page, one article (`/resources/ai-sdlc/`) and the legal page. | `03` |
| D-13 | Legal page (`/legal/`): copied from the old DevCult site. Changes: contact email is `hi@devcult.io`; the "contact form" item now describes email and Cal.com booking; Cal.com is listed as a third-party service. | `src/pages/legal.astro` |

## Open

| ID | Item | Owner | Blocks |
|----|------|-------|--------|
| OQ-05 | TODO after the staging deploy: make the Open Graph image (1200×630) from the approved design. Path `public/og-index.png`, then set `SITE.ogImage`. | Agent | Production |
| OQ-06 | Legal review of the copied legal page (Cal.com entry, email change). | Human | Production |

## Backlog (low priority)

### B-1. Articles

Translate and publish one at a time as Markdown in `src/content/resources/`. The owner reviews
each article (OQ-07). The source text must be fetched again; the local copy was deleted.
Internal links between articles are added when both articles exist.

| # | Slug | English title (working) | Words | Status |
|---|------|-------------------------|-------|--------|
| 1 | `ai-sdlc` | AI SDLC: how to embed AI agents across the whole development cycle | 1,383 | Translated, on staging, review pending |
| 2 | `vnedrenie-ii-v-razrabotku` → `ai-adoption-plan` | AI adoption in software development: a 3-month step-by-step plan | 3,502 | To do |
| 3 | `ai-pilot-templates` | Templates for an AI pilot: baseline script, AI policy, spec | 1,962 | To do |
| 4 | `harness-engineering` | Harness engineering: what it is and how to build an environment for AI agents | 1,266 | To do |
| 5 | `spec-driven-development` | Spec-driven development with AI agents | 1,088 | To do |
| 6 | `agentic-development` | Agentic development: how a team works with AI agents | 1,145 | To do |
| 7 | `context-engineering` | Context engineering: how to give an AI agent the right context | 1,083 | To do |
| 8 | `multi-agent-development` | Multi-agent development and AI agent orchestration | 929 | To do |
| 9 | `agents-md` | AGENTS.md: how to write instructions for AI agents in a repository | 959 | To do |
| 10 | `agents-md-templates` | AGENTS.md templates for TypeScript, Python, Go, Java and PHP | 3,044 | To do |
| 11 | `claude-md` | CLAUDE.md: how to set up Claude Code instructions for a team | 989 | To do |
| 12 | `ai-code-review` | AI code review: how to add agent review to the team process | 901 | To do |
| 13 | `ai-test-generation` | AI test generation: how to get tests that catch bugs | 970 | To do |
| 14 | `llm-gateway` | LLM gateway (AI gateway) and on-premise models for development | 959 | To do |
| 15 | `dora-metrics` | DORA metrics: what to measure in development and how to calculate it | 1,087 | To do |
| 16 | `ai-impact-metrics` | How to measure the impact of AI on development: productivity metrics | 991 | To do |

### B-2. Tooling and features deferred during the simplification

Add each item when its trigger happens, not before.

| Item | Add when |
|------|----------|
| `/resources/` index page and a "Resources" nav link | 3 or more articles are published. |
| MDX (`@astrojs/mdx`) | An article needs a component (for example an interactive checklist or a copy button). |
| JSON-LD (`Organization`, `Article`) | Before production, with the production URL. |
| Mobile navigation menu (`<details>`, no JavaScript) | The landing page gets more sections, or analytics shows mobile users look for navigation. |
| Stylelint | The CSS grows past the four current files, or `lint-source.mjs` misses a real defect. |
| External link checker | Articles with external links are published (internal links are already checked by `check-dist.mjs`). |
| Unit tests (`node --test`) | `src/lib/` gets logic beyond `trackEvent` and `getUmamiConfig`. |
| Release gate (`check:release`: no placeholders, production URL, OG image set) | The production switch. |
| RSS feed | 3 or more articles are published. |
