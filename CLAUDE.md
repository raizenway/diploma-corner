# CLAUDE.md

This file guides Claude Code (claude.ai/code) when working in this repository.

## Project status

**Diploma Corner Community Platform** is a web app for *Diploma Corner* ("Dipcor"), a community of Polban diploma students and alumni. Its tagline is **"One Purpose, Zero Fear"**.

## ## General Workflow Rules

1. Follow the project lifecycle:
   - Phase 1: Requirements Engineering (SRS)
   - Phase 2: System Design (Architecture, ERD, OpenAPI, UI/UX)
   - Phase 3: Implementation
   - Phase 4: Verification & Validation

2. Before executing a request, classify it:
   - Requirement Change: Update SRS first, increment its version,
     and obtain user approval before modifying dependent artifacts.
   - Design Change: Verify its supporting requirement. Propose the
     design change and obtain approval before modifying the artifact.
   - Bug Fix: Identify the violated requirement or existing behavior.
     Fix it without unnecessarily changing approved requirements.
   - Refactoring: Preserve existing behavior and requirements.
   - Documentation: Update the relevant documentation without
     introducing unapproved requirements.

3. Never invent business rules, requirements, data structures,
   or system behavior. If information is insufficient, ask the user.

4. Maintain traceability between requirements, design artifacts,
   database schema, API contracts, and implementation.

5. Before executing a task, inspect the relevant project documents
   and verify that the request is consistent with approved decisions.

6. Do not modify downstream artifacts when their upstream
   requirements or design decisions have not been approved.

## Database Workflow Rules

1. Database schema must be derived from approved requirements.
   Never introduce tables, columns, relationships, or constraints
   without a supporting requirement or approved technical decision.

2. Before proposing schema changes:
   - Inspect the current ERD.md and ERD.dbml.
   - Inspect the actual database schema and existing migrations.
   - Identify affected tables, relationships, and existing data.
   - Explain the reason and impact of each proposed change.

3. Present schema changes as a proposal and obtain user approval
   before modifying database artifacts.

4. After approval:
   - Update ERD.md and ERD.dbml.
   - Ensure both documents remain synchronized.
   - Obtain approval for the updated ERD before writing migrations.

5. Migration rules:
   - Follow the project's existing migration conventions.
   - Never modify an already-applied migration.
   - Never silently drop or overwrite existing data.
   - Consider transaction safety and rollback implications.
   - Explain potentially destructive or irreversible changes
     and obtain explicit approval before executing them.

6. Database integrity:
   - Use appropriate PK, FK, UNIQUE, NOT NULL, and CHECK constraints.
   - Consider indexing based on actual query requirements.
   - Enforce business-critical data integrity at the database
     or transactional application layer where appropriate.

7. After migration:
   - Verify the migration against the intended schema.
   - Verify ERD.md and ERD.dbml consistency.
   - Report the migration files created and verification results.


## ## UIUX Workflow Rules

1. Requirement Traceability:
   - Every screen and major UI component must be supported by
     an approved requirement or an approved design decision.
   - If a requested UI change is not supported by existing
     requirements, ask the user before proceeding.

2. Design System:
   - Follow the existing Foundations, Brand Assets, and
     Components defined in the System Design page.
   - Reuse existing components and design tokens whenever possible.
   - If existing components or design tokens are insufficient,
     propose the necessary additions or modifications and
     obtain user approval before changing the design system.

3. Data Consistency:
   - Every persisted UI field must have a clearly identified
     source in the approved database schema.
   - Derived data must have a documented calculation or query source.
   - UI state must not be treated as persistent database data
     unless explicitly required.
   - External data must have a documented source and integration.

4. UI States:
   - Consider loading, success, empty, error, disabled,
     and validation states where applicable.
   - Ensure user interactions have clear feedback.

5. Responsive Design:
   - Consider desktop, tablet, and mobile layouts.
   - Preserve usability and content hierarchy across screen sizes.

6. Design Approval:
   - Present proposed UI changes for user review.
   - Do not proceed with implementation until the relevant
     design has been approved.

7. Traceability:
   - Use the following frame naming convention:
     [KOD-XXX] [Requirement IDs] Frame Name.
   - Example: [UM-001] [FR-034, FR-005] Manajemen Pengguna.
   - Follow SRS §6.7 for the feature registry. Use 1–3 uppercase letters and a stable, unique three-digit sequence per feature across pages, including screen states. Do not renumber existing screens or apply screen IDs to system components.
   - Update the UI Design documentation whenever approved
     design decisions or reusable components change.

## UI design (`UIUX/draft_v1.pen`)

- `.pen` files are encrypted. **Use only the `pencil` MCP tools** (`get_app_state`, `execute`, `read_skill`) on them, never Read or Grep.
- The file has one page with four top-level frames:
  - **Foundations**: colours, typography, radius.
  - **Brand Assets**: Asset such as logo, decoration
  - **Components**: Reusable UI Component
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
  - Radius: `radius-s` 6, `radius-m` 12, `radius-l` 20, `radius-pill` 999.
- Reusable components: Check the 'Components' frame in 'System Design' page
- 
## Layout

```
Requirement/
  Wawancara User.md                                   # Interview guide for interview 1 with the founder (Farhan Yuscatama), 10 Dec 2026. Question list is done; findings tables are still empty.
  Software Requirement Specifications - Draf.md       # SRS template v0.1. Not yet filled for this project.
  Application Architecture Specification - Draf.md    # Architecture template v0.1, meant for Phase 2. The stack in it is only proposed.
  Entity Relationship Diagram - Draf.md               # ERD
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
- Update the CLAUDE.md if needed
## Domain knowledge (from the UI draft)
- Planned stakeholders: Management, Member, Guest
- Planned membership: Free/Premium
- Planned module: Event, Article, Job Info, LMS (Module and Test), CV Maker
- External touchpoints seen so far: a WhatsApp group (join CTA), Instagram `@diplomacorner`, and Zoom/Google Meet links.

## 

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
