# CLAUDE.md

This file guides Claude Code (claude.ai/code) when working in this repository.

## Project status

**Diploma Corner Community Platform** is a web app for *Diploma Corner* ("Dipcor"), a community of Polban diploma students and alumni. Its tagline is **"One Purpose, Zero Fear"**.

The project is at **Phase 1 (Requirements)**. **No application code exists yet.** There is no build, lint or test command, no `package.json` or `go.mod`, and the folder is not a git repository. The work so far is requirement documents and a UI draft.

Lifecycle used by the docs: Phase 1 SRS → sign-off by the owner → Phase 2 Design (architecture spec, ERD, OpenAPI) → implementation → Phase 4 testing/UAT.

## Layout

```
Requirement/
  Wawancara User.md                                   # Interview guide for interview 1 with the founder (Farhan Yuscatama), 10 Dec 2026. Question list is done; findings tables are still empty.
  Software Requirement Specifications - Draf.md       # SRS template v0.1. Not yet filled for this project.
  Application Architecture Specification - Draf.md    # Architecture template v0.1, meant for Phase 2. The stack in it is only proposed.
UIUX/
  draft_v1.pen                                        # pen.dev design: design system, components and the homepage
  draft_v1-assets/                                    # PNG/JPG assets used by the .pen file (logos, decorative shapes, icons, event photos)
```

## Working with the documents

- **All project documents are written in Indonesian.** Keep them in Indonesian when you edit or extend them. Use the terms the user uses, and use each term consistently.
- Both draft templates still contain placeholders in `[square brackets]` and example rows marked *(contoh)*. Blockquotes (`>`) are guidance for the author and are removed before the document goes to the user.
- Mark anything the user has not confirmed with **[ASUMSI]**. Never present an assumption as agreed.
- SRS ID scheme, which the traceability matrix depends on:
  - `P-xx`: problems
  - `BR-xx`: business rules
  - `FR-xxx`: functional requirements
  - `NFR-xx`: non-functional requirements
  - `A-xx`: assumptions
  - `C-xx`: constraints
  - `EI-xx`: external interfaces
  - `US-xx`: user stories
  - `R-xx` / `TR-xx`: project and technical risks
  - `ADR-xxx`: architecture decisions
- How to write an FR:
  - Use the form "Sistem harus [kemampuan] ketika [kondisi]."
  - One requirement must be testable on its own.
  - Give it a MoSCoW priority (Must / Should / Could / Won't).
  - Every Must needs acceptance criteria.
  - Avoid vague words such as "cepat" or "mudah".
- Every technical decision in the architecture spec must trace back to an SRS FR, NFR or constraint.
- Workflow after the interview:
  1. Fill in the interview notes within 24 hours.
  2. Move the findings into the SRS.
  3. Get the SRS reviewed by the founder.
  4. Get written sign-off.
  5. After sign-off, changes go through a written change request.
- Known inconsistency: section 9 of `Wawancara User.md` refers to "bagian 8" for the notes, but the notes are in section 3.

## Domain knowledge (from the UI draft)

- Recurring programs are hashtag-branded:
  - **#PojokNgopi**: career and soft-skill talks, usually online via Zoom, numbered as episodes.
  - **#PojokNgaji** and **#SafariKajian**: Islamic study sessions, online (Google Meet) or at a mosque.
  - **#PojokSehat**: wellness and outdoor activities, such as the **Dipcor Muncak** hikes.
  - Other events: Wisuda Bareng, Buka Bersama.
- Events have: date, time (WIB), mode (Online / Offline / Outdoor), location or Zoom link, speaker (*Narasumber*) with role, seat quota ("42 kursi tersisa"), and registration. Events are free for diploma students.
- Planned site navigation: Beranda, Agenda, Weekly Routine, Dokumentasi, Tentang, Masuk (login).
- The registration form collects: full name, campus email, WhatsApp number.
- External touchpoints seen so far: a WhatsApp group (join CTA), Instagram `@diplomacorner`, and Zoom/Google Meet links.

## UI design (`UIUX/draft_v1.pen`)

- `.pen` files are encrypted. **Use only the `pencil` MCP tools** (`get_app_state`, `execute`, `read_skill`) on them, never Read or Grep.
- The file has one page with four top-level frames:
  - **Foundations**: colours, typography, radius.
  - **Brand Assets**
  - **Components**
  - **Beranda**: the homepage. Its sections are Header, Hero, Statistik, Acara Mendatang, Dokumentasi, Ajakan Bergabung, Footer.
- Design tokens are stored as pen variables, and the frontend should reuse these names:
  - Colours:
    - `primary` #FFC045
    - `primary-strong` #F0A81E
    - `primary-soft` #FFF3D6
    - `ink` #1A1A1A
    - `ink-muted` #5C5A55
    - `ink-subtle` #8E8B84
    - `surface` / `canvas` #FFFFFF
    - `border` #E4E2DD
    - `success` / `danger` / `info`, each with a `-soft` variant
  - Fonts: `font-display` = Gabarito, `font-body` = DM Sans. Headings use italic bold.
    - Note: the Foundations typography labels say "Display / DM Sans 800 Italic" while the variable says Gabarito. Check with the user which one is intended.
  - Radius: `radius-s` 6, `radius-m` 12, `radius-l` 20, `radius-pill` 999.
- Reusable components:
  - Button, in variants primary, dark, outline and link
  - Hashtag Title
  - Role Tag
  - Speaker
  - Info Row
  - Routine Card
  - Input Field
  - Site Header
  - Site Footer
  - Event Card
  - Stat Item
  - Logo variants
  - Decorative shapes: Circles, Rectangles, Wave, Garis, and others

## Proposed technical direction (not decided)

The architecture draft gives the following as **proposals** (ADR status "Diusulkan"). Do not treat them as final until the architecture spec is validated against an approved SRS:

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, TanStack Query.
- **Backend:** a Go modular monolith.
  - Libraries: `net/http` (Go 1.22+) or Chi, sqlc with pgx, golang-migrate, go-playground/validator, and `log/slog`.
  - Handlers stay thin, business logic lives in services, and data access lives in repositories.
- **Data and auth:**
  - Database: PostgreSQL.
  - Auth: a short-lived JWT plus a refresh token. Passwords are hashed with argon2id or bcrypt.
  - Access control: RBAC, enforced in the backend.
- **API:** REST/JSON under `/api/v1`, with the OpenAPI 3 contract written *before* implementation, a uniform JSON error format, and health endpoints `/healthz` and `/readyz`.
- **Infrastructure:** Docker Compose, Caddy, Cloudflare, GitHub Actions with GHCR, and AWS or another free-tier host (ADR-004 is still open).
- **Key constraint:** infrastructure cost should be free or close to zero.
- **Localisation:** Bahasa Indonesia, WIB timezone, Rupiah.
- **Planned monorepo layout:**
  - `/frontend`
  - `/backend`, containing:
    - `cmd/api`
    - `internal/{config,http,<modul>,platform}`
    - `migrations`
    - `db/queries`
  - `/docs` (including `/docs/adr`)
  - `/deploy`
  - `/.github/workflows`
- The developer is a single person who is learning Go and Next.js. Keep designs simple and avoid microservices or heavy abstractions.
