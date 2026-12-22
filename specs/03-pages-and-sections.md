# 03 — Pages and Sections

The copy in this file is seed content. The implementing agent copies it as written into the
named file. After that, the code file is the source of truth and copy edits happen there.
Copy is US English, sentence case.

## 1. Routes and metadata

| Route | File | Title | Description |
|-------|------|-------|-------------|
| `/` | `pages/index.astro` | `SITE.title` | `SITE.description` |
| `/resources/<slug>/` | `pages/resources/[slug].astro` | entry `title` | entry `description` |
| `/legal/` | `pages/legal.astro` | `Legal & Privacy` | Legal information, privacy policy and company details |
| `/404.html` | `pages/404.astro` | `Page not found` | `The page does not exist.` (noindex) |

- `SITE.description`: `DevCult implements an AI SDLC: over three months, we integrate AI agents into the development process for a pilot team, measure the impact on speed and quality, and prepare the system for scaling.`
- `SITE.ogDescription`: `Over 3 months, we build an AI SDLC with a pilot team: we integrate AI agents into the development process and measure the impact on speed and quality.`

## 2. Landing page

Order, ids and tones. Nav labels appear in the header at `lg` and above; below `lg` the
header shows the logo and the CTA only (no menu, no JavaScript).

| # | File | `id` | Tone | Nav label |
|---|------|------|------|-----------|
| 1 | `Hero.astro` | `top` | light | — |
| 2 | `Problem.astro` | `problem` | dark | Problem |
| 3 | `Maturity.astro` | `maturity` | light | Maturity |
| 4 | `Factory.astro` | `factory` | light | Software Factory |
| 5 | `Trust.astro` | `trust` | dark | Trust |
| 6 | `Rollout.astro` | `rollout` | light | Rollout |
| 7 | `Cases.astro` | `cases` | dark | Cases |
| 8 | `Principles.astro` | `principles` | light | — |
| 9 | `Team.astro` | `team` | light | Team |
| 10 | `Contact.astro` | `contact` | dark | — |

Header CTA: `Book a call` → `SITE.bookingUrl`.
Sections 2–10 use `.split` at `lg` (header left, content right) unless stated.

### 2.1 Hero

- Label: `AI SDLC for engineering teams`
- H1: `Speed up software delivery with AI`
- Lead: `In three months we build an AI SDLC with your pilot team. We embed AI agents in your development process, measure how speed and quality change, and prepare the process for rollout to your other teams.`
- Primary CTA: `Discuss an AI SDLC rollout` → `SITE.bookingUrl`. Secondary CTA: `How the rollout works` → `#rollout`.
- Proof points (`.grid-4`, each an `.item`): `Every agent change is tested, reviewed and traceable in git` · `We work with your stack and your codebase` · `Results in numbers: DORA metrics before and after` · `The process and the knowledge stay in your company`.
- Secondary value line (`.callout`, below the proof points): `Private, secure and responsible by design: your code and data stay inside your perimeter, and people stay accountable for every decision.` with a link `How we handle AI risk` → `#trust`.

### 2.2 Problem (dark)

- Label: `The problem`
- H2: `AI speeds up writing code. It does not necessarily speed up delivery.`
- Lead: `Developers already write code in Cursor and Claude Code and finish individual tasks faster. The team as a whole speeds up much less.`
- Items (`.grid-2`):
  1. `AI stays a tool of individual developers` — `Everyone uses their own tools, prompts and approaches. One person knows the techniques that work, and they never reach other teams.`
  2. `The bottleneck moves downstream` — `Code gets written faster, but task definition, review, testing, fixes, approvals and deployment take more and more time.`
  3. `Agents lack engineering context` — `Requirements live in Jira, knowledge lives in Confluence and in developers' heads, and architecture rules live in code review history. The agent cannot reach this knowledge.`
  4. `The result is hard to measure` — `There is more code and there are more pull requests. But it is unclear whether tasks reach release faster, whether the team ships more, or whether rework has grown.`
  5. `Shadow AI` — `Developers paste code and customer data into tools that nobody approved. The company does not know what left its perimeter.`
- Closing (`.callout`): `To make the whole team faster, faster coding is not enough. You have to rebuild the full path of a task, from requirement to production.`

### 2.3 Maturity

- Label: `Maturity model`
- H2: `Four levels. Most teams are at level one.`
- Body: `The path always starts with a developer's personal tools. The next step is where teams usually get stuck. To move from level one to level three, you have to change how your company defines and accepts work. A more powerful agent does not replace that.` / `In diagnostics we find out where you are now and which transition pays off this year. Skipping a level does not work.`
- Diagram (`.stairs`, full width below the split): per level `Level n` label + outcome. Level 3 has `data-highlight` and the tag `Pilot target`.
- Breakdown (`.grid-4`, `.item`): label `Level n. <name>`, H3 title, body.

| n | Name | Outcome | Title | Body |
|---|------|---------|-------|------|
| 1 | AI assistant | Developers work faster | AI helps the developer | Developers use Cursor, Claude Code and other tools for code, tests and one-off tasks. Individual people work faster. |
| 2 | Agentic development | The agent writes the code | The developer manages agents | The agent receives a task with context and makes most of the change itself. The developer defines the task and accepts the result, and writes less code by hand. |
| 3 | AI SDLC | The team works faster | Agents work across the whole cycle | Specs, specialized agents and quality gates form one process from requirement to production. People review the work at checkpoints. The full path of a task to release gets faster. |
| 4 | AI across the company | A shared engineering foundation | One process for the whole engineering organization | Teams work on shared infrastructure: shared knowledge, rules, agents, checks and metrics. A new team starts in a ready process from day one. |

### 2.4 Software Factory architecture

- Label: `Software Factory architecture`
- H2: `The Software Factory: where your team and agents work together`
- Lead: `The specification becomes the main document of a task. Agents write code from the spec. People set the boundaries and accept the result.`
- Callout: `One agent hands its work to a reviewing agent. If the check fails three times in a row, a person takes over the task.`
- Diagram (`.layers`, top to bottom): `Quality gates` `ci / review` · `Specifications` `specs` · `Knowledge base` `docs / adr` · `Rules and guardrails` `agent rules` · foundation `Your repository` `git`.
- H3 `Four layers over your codebase`, then a `<dl>`:
  - `Quality gates` — `Routine tasks are checked automatically. Where a mistake is expensive, a person reviews the code.`
  - `Specifications` — `Acceptance criteria become tests before the agent writes code. A task is done only when CI proves it.`
  - `Knowledge base` — `The architecture map, contracts and decision log are versioned in git next to the code.`
  - `Rules and guardrails` — `Agent instructions for your stack and codebase. A person reviews changes that can affect other parts of the system. Agent rules are versioned and tested: before a rule change goes live, it runs on a set of past tasks, so that the agents do not get worse.`

### 2.5 Trust — AI privacy, security and ethics (dark)

- Label: `AI privacy, security and ethics`
- H2: `Private, secure and responsible AI`
- Lead: `Speed must not cost you control. We build the Software Factory so that your code, your data and your decisions stay yours.`
- Items (`.grid-2`):
  1. `Your code stays in your perimeter` — `Agents work through a single LLM gateway. Sensitive tasks run on models on your own servers. Code and data go only to providers you approve.`
  2. `Every model request is logged` — `The gateway logs all requests to model providers, isolates API keys and enforces token budgets per team.`
  3. `Agents follow the same rules as people` — `No agent reviews its own code. Changes that affect other teams go to a human architecture review.`
  4. `People stay accountable` — `People set the boundaries, accept the result and own every decision. Git shows which change came from an agent and which from a person.`
  5. `Agents work in a sandbox with least privilege` — `Agents run in isolated environments. They get only the tools and repositories that the task needs, and they never get production credentials. Text from issues, web pages or documents cannot widen their permissions.`
  6. `Your data does not train models` — `We use only provider contracts that exclude training on your data and limit data retention. The gateway masks the secrets and personal data that it detects before a request leaves your perimeter.`
  7. `Dependencies that agents add are checked` — `Each new package that an agent adds is pinned, scanned for known vulnerabilities and checked for its license. Secret scanning runs before each commit.`
  8. `An EU company under GDPR` — `Developer Culture OÜ is an EU company. We work under GDPR and sign a DPA and an NDA on request.`

### 2.6 Rollout (data: `steps.yaml`)

- Label: `Rollout`
- H2: `Five steps: from diagnostics to handing the process to your team`
- Phase strip (`Flow`): `Diagnostics → Factory v1 → Workshop → Accompaniment → Handoff`, last node `accent`.
- Steps (`<ol>`, each step: `Step n` label, phase tag, timing tag when present, H3 title, body paragraphs, note as `.callout`).

```yaml
- id: diagnostics
  number: 1
  phase: Diagnostics
  timing: 2 weeks
  title: We study how your development works
  body:
    - "Our agent scans your repositories, and an architect reviews your architecture and processes. We look at where tasks are defined: in a Jira you cannot drop, or in markdown specs directly in the repository."
  note: We agree on the target metrics and how to measure them before the pilot starts. We record baseline metrics, and after three months you get a written report with the before and after numbers.
- id: factory-v1
  number: 2
  phase: Factory v1
  timing: 2 weeks
  title: We build the first version of your Software Factory
  body:
    - Rules, knowledge base, specifications and quality gates for your stack.
  note: "The factory itself takes a few days to build. The rest of the time goes into agreeing on roles: who on the team owns the factory from then on."
- id: workshop
  number: 3
  phase: Workshop
  title: Launch
  body:
    - "The pilot team runs two or three real tasks from its backlog through the full cycle: spec, code from the agent, review, deployment. After the workshop, the team works only in the new process."
  note: So that the team is not afraid to experiment, pilot tasks do not count toward individual defect KPIs. All quality gates stay on. If speed drops, it drops for less than a week.
- id: accompaniment
  number: 4
  phase: Accompaniment
  timing: 2–3 months
  title: We support your team
  body:
    - The architect is available in chat. Git shows where the agent worked and where a person corrected the code by hand. We analyze each such case and change the factory rules to match. Once a week, the team links defects to specs.
  note: If people keep fixing code by hand, the error repeats in the next task. Fix the rules and checks that caused it.
- id: handoff
  number: 5
  phase: Handoff
  timing: Review
  title: We show the result and hand over the process
  body:
    - "After three months we compare DORA metrics and AI metrics with the baseline: what share of decisions agents make, and how these decisions affect quality."
    - "Your own people launch the next team: 1–3 employees whom we train from day one as the internal factory team. The new team starts with a ready Software Factory."
```

- Deliverables panel (`.item data-highlight`): H3 `What stays with you`, text `Everything lives in your repository as part of the codebase and keeps working after we leave.`, list: `Knowledge base and architecture map` · `A decision log as a team practice` · `Prompt templates for typical tasks` · `A code review policy for work with AI` · `A quality gate checklist by task type` · `An internal factory team: 1–3 people` · `An AI usage policy: approved models, data classes and tools` · `An audit trail of agent changes` · `An evaluation set for your agent rules`.

### 2.7 Cases (dark, data: `cases.yaml`)

- Label: `Case studies`
- H2: `What a mature process looks like in practice`
- Lead: `Clients are anonymized under the terms of our agreements. Below is how the process we built in real teams works.`
- Each case (full width, stacked): context label, H3 title, body, `Flow` with `flowLabel` as accessible name, `flowNote`, highlights (`.grid-2`).

```yaml
- id: agent-chain
  order: 1
  context: Large enterprise, existing system
  title: An agent chain with an orchestrator
  body:
    - "The team already worked confidently with agents on individual tasks. It moved to a chain of agents that hand the task to each other: the Planner creates a branch and a pull request and updates the specs, the Coder writes the code, and the Reviewer checks the code and CI."
  flowLabel: Agent chain with human checkpoints
  flow:
    - { title: Planner, kind: agent }
    - { title: Human check, kind: human }
    - { title: Coder, kind: agent }
    - { title: Reviewer, kind: agent }
    - { title: Human check, kind: human }
  flowNote: Return to the agent goes through comments in the pull request. The task state is a pull request label in GitHub.
  highlights:
    - title: A closed perimeter as a security requirement
      body: "A single LLM gateway: all requests to providers go through it and are logged, keys are isolated, teams have token budgets, and the model is chosen by security requirements and price. A model on the company's own servers handles sensitive tasks."
    - title: No vendor lock-in
      body: Changing the model does not require changes to the agents' code.
- id: shared-harness
  order: 2
  context: Product development, new products
  title: A shared harness across several products
  body:
    - "A team of eight people runs several products at the same time on a shared corporate harness. Agents run the quality checks: one model writes the code, another model reviews it. The rule \"authors do not review their own code\" applies to agents too."
  flowLabel: How a bug becomes a rule
  flow:
    - { title: Bug found by the reviewer agent, body: "The base tests are green, but totals in the summary report do not match for some clients.", kind: agent }
    - { title: Analysis on data, body: "We do not fix on the first guess. We look at the specific records where the totals differ.", kind: agent }
    - { title: Root cause, body: "Aggregation used server UTC instead of the client's local date: a deal at 23:40 moved to the next day.", kind: agent }
    - { title: Rule in the harness, body: "A \"symptom / cause / check\" rule and a new check in review.", kind: agent }
    - { title: Next product, body: The agent applies the rule from the first task., kind: accent }
  flowNote: The defect is fixed in the harness, and the rule applies to every following task.
```

The bug-to-rule flow is vertical at all widths (`Flow` prop `vertical`).

### 2.8 Principles (data: `principles.yaml`)

- Label: `How we work`
- H2: `Five operating principles`
- Items (`.grid-2`, numbered):

```yaml
- { id: team-builds, order: 1, title: The team builds the factory itself, body: "We have no ready-made, out-of-the-box solution. Your team builds the agents and rules for its stack and codebase together with us. What a team builds itself, it later maintains." }
- { id: everything-stays, order: 2, title: Everything stays with you, body: "The knowledge base, decision log, prompt templates and policies live in your repository as part of the codebase and keep working after we leave. We care about your experience, because we hope you will recommend us to your friends and partners." }
- { id: review-by-impact, order: 3, title: Review scaled to impact, body: "Tasks that touch one module go through automated checks. For tasks that affect other teams, the agent itself sends the change to architecture review." }
- { id: edit-instructions, order: 4, title: Developers edit the instructions, body: "The main change for a developer: they edit the instructions for agents, and the code comes out of them. Fixing agent code by hand is like patching a binary after the compiler." }
- { id: focused-teams, order: 5, title: Teams focus on what matters, body: "Agents take over the repetitive work: routine tests, boilerplate and status updates. The same team ships more with less burnout and spends its attention on design, product decisions and the hard problems. Departments that never had developer time get tools that one engineer builds with agents on the ready factory." }
```

- Non-promises (`.item`, H3 `What we do not promise`, plain `<ul>`):
  `Full agent autonomy within a quarter will not happen. The goal of the pilot is a stable process in one team and people who will carry it to other teams.` ·
  `Architecture and product decisions stay with you. We provide the process and the numbers.`

### 2.9 Team (data: `team.yaml`)

- Label: `Team`
- H2: `You work directly with the founder`
- Per person: photo (square, 320px, `alt` = name), H3 name, role label, bio.

```yaml
- id: denis-pisarev
  order: 1
  name: Denis Pisarev
  role: Technical Founder
  photo: ../assets/team/denis-pisarev.jpg
  links:
    - { label: LinkedIn, href: https://www.linkedin.com/in/pisarevden }
    - { label: GitHub, href: https://github.com/TriplEight }
  bio: >-
    AI consultant and technical lead with over 15 years' experience in software
    development, architecture and managing engineering organisations — ranging from
    independently building complex systems to roles as CTO and Technical Director. Has
    built AI solutions for large clients and scaled mission-critical infrastructure for
    millions of users worldwide. Experience in agentic AI: agents for business processes
    and the implementation of AI-native SDLC within development teams. Expertise covers
    the entire cycle: architecture, engineering processes, organisational change and
    commercial outcomes.
```

### 2.10 Contact (dark)

- Label: `Discovery call`
- H2: `Let's start with a conversation about your team`
- Lead: `On the first call we look at how your team defines tasks and builds software today, where AI is already in use, and what we can measure. After the call, it is clear which Software Factory to build and which team to start with.`
- Facts (`.label` list): `25-minute call, no obligation` · `You talk to the founder directly` · `NDA on request`
- H3 `Where you can start`, items:
  `Diagnostics` — `2 weeks: architecture, processes, baseline metrics` ·
  `Workshop with your team` — `Launch on real tasks from your backlog` ·
  `Consultation` — `Review your situation and decide where to start`
- CTA: `Book a discovery call` → `SITE.bookingUrl`; text `Or write to` + `mailto:` link.

### 2.11 Footer (dark)

- Logo + `We implement AI SDLC in engineering teams: diagnostics, design, rollout, support and measurement of results.`
- `hi@devcult.io` (mailto) · `Book a call` (booking URL).
- `© <build year> Developer Culture OÜ`.

## 3. 404

H1 `Page not found`, text `The page you requested does not exist.`, secondary button `Back to the home page` → `/`.

## 4. Resources and legal

- Article page: breadcrumb label, `h1` title, lead (description), published date, `.prose`
  body, booking CTA (`cta_book_call_click`, `location: "resource"`).
- Footer: a "Resources" list (event `resource_open`, `location: "footer"`) and a
  "Legal & Privacy" link.
- Legal page: text copied from the old DevCult site (decision D-13 in 00).
- The remaining 15 articles are backlog item B-1 in 00.

## 5. Acceptance (G-E2E)

- The 10 section ids exist in the order of §2, each with exactly one `h2` (hero: one `h1`).
- Counts: 5 problem items, 4 levels in the diagram and 4 in the breakdown, 1 `Pilot target`, 5 factory layers, 8 trust items, 5 steps, 9 deliverables, 2 cases, 5 principles, 2 non-promises, 1 team member with a loaded photo.
- Every booking link has `href === SITE.bookingUrl`.
- No horizontal overflow at 360px and 1280px.
