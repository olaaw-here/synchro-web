# Synchro — Frontend Plan

> **Issue:** FE-01 (GitHub Issue [#7](https://github.com/codethefuture-hackathon/ctf26-beg-synchro/issues/7)), Batch F0
> **Status:** Draft — approved plan implemented; PIC UNASSIGNED pending human confirmation; W12 formal closure blocked until PIC is recorded.
> **Created:** 2026-12-08
> **PIC:** UNASSIGNED
> **Dependencies:** FE-01 is independent of G-ARCH (tracker §4.5).

---

## A. Frontend Inventory

### Current Implementation State

Inspected at repository HEAD on `develop` branch. Evidence-based — no assumptions.

### Existing Files

| File/Path | Description |
|---|---|
| `src/AGENTS.md` | Frontend agent instructions — the only file in `src/` |
| `package.json` | Supabase CLI devDependency only (`supabase@2.122.1`); scripts: `db:*` and `types:generate` only |
| `.env.example` | Root-level environment variable template |

### What Is Not Yet Implemented

The frontend is **entirely unscaffolded**. None of the following exist:

- No `src/app/`, `src/features/`, `src/components/`, `src/pages/`, `src/routes/`
- No `src/types/database.types.ts` (pending DB-15 handoff from backend)
- No `index.html`, `vite.config.ts`, `tsconfig.json`
- No `tailwind.config.*`, `postcss.config.*`
- No React, Vite, TypeScript, Tailwind, shadcn/ui, React Router, React Hook Form, or Zod packages
- No frontend build scripts (`dev`, `typecheck`, `lint`, `format`, `test`, `build`)
- No existing frontend PRs, components, routes, pages, or tests

**Conclusion:** The repository is a backend-first foundation. FE-02 must scaffold the React/Vite project from scratch after this plan is approved and merged.

### Historical PR Evidence (backend only)

| PR | Merge Commit | Issue | Track |
|---|---|---|---|
| PR #2 | `1518e63` | UNSET | BE — S1-BE-01 Supabase init |
| PR #3 | `4a95110` | UNSET | BE — S1-BE-02 Accounts/auth |
| PR #8 | `b2ede90` | #5 (AR-01) | BE+FE — Architecture docs |
| PR #10 | `0cede803` | #9 (AR-03) | BE+FE — D36 amendment |
| PR #11 | `f9cf032` | #6 (AR-02) | Shared — Architecture review |
| PR #14 | (DB-00) | #13 | BE — Domain Expertise master |

No frontend implementation PRs exist.

---

## B. Route and Information Architecture

### Source Label Key

| Label | Meaning |
|---|---|
| `Proposed (DESIGN.md)` | Route path explicitly listed in `docs/DESIGN.md` §Layar Slice 1 |
| `Proposed (new)` | Route newly proposed from PRD, BUSINESS_RULES, API_CONTRACT, or ACCEPTANCE_TESTS scope |
| `TBD` | Route path or behavior not yet resolvable from current documentation |

Indonesian UI labels and route paths are preserved as written in the existing documentation.

---

### Group A — Public (Unauthenticated)

No session required. Available to guests and all account states.

| Route | Indonesian Label | Label | Notes |
|---|---|---|---|
| `/` | Beranda | `Proposed (new)` | Public landing; implied by PRD product overview and DISC-01 |
| `/register` | Daftar | `Proposed (DESIGN.md)` | Student: university picker + campus email + password + confirm. Org: unchanged flow |
| `/login` | Masuk | `Proposed (DESIGN.md)` | Email/password; password manager support; safe feedback |
| `/auth/verify` | Verifikasi Email | `Proposed (DESIGN.md)` | Mandatory student email confirmation. Only public + confirm available until verified (D36) |
| `/auth/callback` | — | `Proposed (new)` | Supabase auth redirect handler; exact path TBD per project config; must be env-allowlisted |
| `/kompetisi` | Kompetisi | `Proposed (new)` | Public competition list/search/filter — DISC-01, FR-05, FUT-03 |
| `/kompetisi/:id` | Detail Kompetisi | `Proposed (new)` | Public competition detail — no private team/profile/recruitment data exposed |

---

### Group B — Suspended-Session Notice

Requires an authenticated session. The documented purpose is specifically to serve suspended users who still hold a valid JWT (DESIGN.md: *"Notice suspended dan logout; tidak melanjutkan data privat"*; SEC-06 / ACCEPTANCE_TESTS.md: *"Own account read cukup untuk notice"*). No private data served. Active-session navigation behavior is **TBD** — source docs do not specify redirect or fallback for non-suspended active sessions on this route.

| Route | Indonesian Label | Label | Access Condition |
|---|---|---|---|
| `/account-status` | Status Akun | `Proposed (DESIGN.md)` | Authenticated session; documented use case: suspended account notice + logout. Active-session behavior TBD. |

---

### Group C — Authenticated Onboarding

Post-signup, before profile is complete. Applies to both students (after email verification and D36 binding established) and organizations (after signup). Student onboarding requires confirmed email and trusted binding per API_CONTRACT.md: *"Akses privat memerlukan konfirmasi dan binding tepercaya sekalipun tersedia sesi."*

| Route | Indonesian Label | Label | Student | Organization |
|---|---|---|---|---|
| `/onboarding/student` | Profil Dasar Mahasiswa | `Proposed (DESIGN.md)` | ✅ Verified student only | ✗ |
| `/onboarding/student/roles` | Pilih Role | `Proposed (DESIGN.md)` | ✅ Verified student only | ✗ |
| `/onboarding/organization` | Profil Organisasi | `Proposed (DESIGN.md)` | ✗ | ✅ Organization account |

---

### Group D — Authenticated Core

Requires: authenticated session + profile complete (for the account's role) + account active.

**Organization verification status does not gate dashboard or profile access.** It gates only the ability to publish and manage competitions. An organization with a completed profile but pending or no verification status can still access `/dashboard`, `/profile`, and `/organisasi/verifikasi`. Source: DESIGN.md (*"org belum terverifikasi bukan kegagalan profil"*), ORG-01, ORG-03 (BUSINESS_RULES.md).

Student access additionally requires confirmed email and established D36 trusted binding.

| Route | Indonesian Label | Label | Student | Organization | Verification Required? |
|---|---|---|---|---|---|
| `/dashboard` | Dashboard | `Proposed (DESIGN.md)` | ✅ Verified student | ✅ Any org with profile | No |
| `/profile` | Profil | `Proposed (DESIGN.md)` | ✅ | ✅ | No |
| `/organisasi/verifikasi` | Ajukan Verifikasi | `Proposed (new)` | ✗ | ✅ Unverified or rejected org | No |
| `/kompetisi/buat` | Buat Kompetisi | `Proposed (new)` | ✗ | ✅ **Verified** org only | **Yes** (ORG-03) |
| `/kompetisi/:id/kelola` | Kelola Kompetisi | `Proposed (new)` | ✗ | ✅ **Verified** org, own competition | **Yes** (ORG-03) |
| `/kompetisi/:id/tim` | Tim di Kompetisi | `Proposed (new)` | ✅ Verified active student | ✗ | No |
| `/tim/buat` | Buat Tim | `Proposed (new)` | ✅ Active, not graduated (D36.6) | ✗ | No |
| `/tim/:id` | Detail Tim | `Proposed (new)` | ✅ | ✗ | No |
| `/tim/:id/kelola` | Kelola Tim | `Proposed (new)` | ✅ Leader only | ✗ | No |
| `/lamaran` | Lamaran Saya | `Proposed (new)` | ✅ | ✗ | No |
| `/rekrutmen` | Inbox Rekrutmen | `Proposed (new)` | ✅ Leader only | ✗ | No |

---

### Group E — Admin

Admin role only. Admin accounts are provisioned internally — no public self-registration (AUTH-01). Admin does not inherit student or organization flows (DESIGN.md: *"Admin diberi shell akses terbatas; tidak memperoleh flow mahasiswa/organisasi lewat fallback"*). Full admin capability matrix is **TBD** pending BL-10 contract approval.

| Route | Indonesian Label | Label | Access Condition |
|---|---|---|---|
| `/admin` | Admin Dashboard | `Proposed (new)` | Admin + active account only |
| `/admin/verifikasi` | Review Verifikasi | `Proposed (new)` | Admin + active |
| `/admin/kompetisi` | Kompetisi Platform | `Proposed (new)` | Admin + active |
| `/admin/akun` | Kelola Akun | `Proposed (new)` | Admin + active; exact scope TBD per BL-10 |

> **Note on `/admin` label:** DESIGN.md mentions only *"Admin diberi shell akses terbatas"* without assigning a specific route path. The `/admin` path is a reasonable convention but is newly proposed, not explicitly listed in DESIGN.md.

---

## C. User Flows

> Route guards are UX only. Backend RLS/RPC enforces authorization at all times (DESIGN.md §State dan aksesibilitas, `src/AGENTS.md`).

### C.1 Guest

```mermaid
flowchart TD
    A([Guest visits app]) --> B["/ — Beranda / Landing"]
    B --> C["/kompetisi — public list/search/filter"]
    C --> D{Search or filter?}
    D -->|Yes| E[Filter by keyword or domain]
    E --> C
    D -->|No| F["/kompetisi/:id — competition detail"]
    F --> G{Want to join or create a team?}
    G -->|Yes| H[Prompted to register or login]
    G -->|No| C
    H --> I["/register — choose Student or Organization"]
    I --> J[Signup flow]
    B --> K["/login — existing account"]
    K --> L[Auth routing based on role and status]
```

**Access:** Unauthenticated. All Group A routes available.
**Denied:** All Group B–E routes; no draft competitions, team data, profiles, or recruitment data exposed (DISC-01, FUT-03).

---

### C.2 Student

```mermaid
flowchart TD
    A([Student visits /register]) --> B["University picker + campus email + password + confirm password"]
    B --> C{Server domain validation D36}
    C -->|UNSUPPORTED_DOMAIN| D["Show: Gunakan email resmi universitas Anda"]
    C -->|UNIVERSITY_DOMAIN_MISMATCH| E["Prompt: correct university selection or email"]
    C -->|INVALID_INPUT| F["Show field-level validation error"]
    C -->|OK| G["/auth/verify — mandatory email confirmation"]

    G --> H{Email confirmed and trusted binding established?}
    H -->|No — session null or unconfirmed| I["Only Group A + /account-status available"]
    I --> J["Resend confirmation — safe retry, no private access granted"]
    H -->|Yes — D36 binding verified| K["Redirect to onboarding or dashboard"]

    K --> L{Profile exists?}
    L -->|No| M["/onboarding/student — basic profile"]
    M --> N["Name, study program, student_status dropdown D30, education_level dropdown D31"]
    N --> O{Skip roles or select roles?}
    O -->|Skip| P["/dashboard — 0 role tags valid; no minimum enforced at onboarding"]
    O -->|Select| Q["/onboarding/student/roles — domain filter + role picker"]
    Q --> R["Select 0–5 role tags; skip valid; no forced minimum"]
    R --> P
    L -->|Yes| P

    P --> S["Browse competitions"]
    S --> T["/kompetisi — list/search/filter"]
    T --> U["/kompetisi/:id — detail + eligibility explanation"]

    U --> V{student_status = graduated?}
    V -->|Yes — graduated D36.6| W["Browse and manage profile only"]
    W --> X["Create Team and Apply buttons disabled with GRADUATED_STUDENT message"]
    V -->|No — active| Y{Eligible for this competition?}
    Y -->|Not eligible| Z["Eligibility explanation shown; can still browse publicly"]
    Y -->|Eligible| AA["/kompetisi/:id/tim — teams in competition"]

    AA --> AB["/tim/:id — team detail"]
    AB --> AC{Has role tags and cv_url?}
    AC -->|No| AD["Directed to complete profile — cv_url required at apply D15"]
    AC -->|Yes| AE{Role tag matches position role_id?}
    AE -->|Exact match D12| AF["Apply without warning"]
    AE -->|No match; has ≥1 role tag D13| AG["Apply with mismatch warning"]

    P --> AH["/tim/buat — create team; active student only; blocked if graduated"]
    AH --> AI["Select competition, name, description, positions each with one role tag D14 and quota"]
    AI --> AJ["Atomic creation: 1 leader + sum of quotas = fixed capacity D24/D23"]
    AJ --> AK["/tim/:id — own team view"]
    AK --> AL["/tim/:id/kelola — leader controls"]
    AL --> AM["Open or close recruitment; reallocate empty slots D25; transfer leadership atomically D27"]
    AL --> AN["/rekrutmen — leader recruitment inbox"]
    AN --> AO["View incoming applications; approve or reject"]
    AO --> AP["Approve = direct membership D09; other pending cancelled atomically D08/D20"]

    P --> AQ["/lamaran — own application list"]
    AQ --> AR["View status: pending / accepted / rejected / withdrawn / cancelled"]
    AR --> AS{Withdraw?}
    AS -->|Yes if pending| AT["Withdraw application"]

    P --> AU["/profile — own profile edit"]
    AU --> AV["Edit name, study program, student_status, education_level, cv_url, portfolio, role tags"]
    AV --> AW["University shown read-only D36; email field not editable D36.5"]
```

---

### C.3 Organization

```mermaid
flowchart TD
    A([Organization visits /register]) --> B["Select Organization role"]
    B --> C["Email + password + confirm — no university picker or domain validation; org signup unchanged D36"]
    C --> D{Signup result}
    D -->|Error| E["Show safe error feedback"]
    D -->|OK| F["/onboarding/organization"]

    F --> G["Name, organization type, description, contact person name, contact number — required"]
    G --> H["Affiliated institution — optional"]
    H --> I{Save profile}
    I -->|Validation error| J["Show field errors; previous state intact"]
    I -->|Success| K["/dashboard — org shell"]

    K --> L{Verification status?}
    L -->|Not yet submitted| M["/organisasi/verifikasi — submit verification"]
    L -->|Pending| Q["Waiting for admin review"]
    L -->|Rejected| T["Rejection reason shown"]
    L -->|Approved| S["Verified organization"]

    M --> N["Official URL required D37 + optional private evidence URL"]
    N --> O{Submit}
    O -->|VERIFICATION_PENDING_EXISTS| P["Show: already has a pending request"]
    O -->|OK| Q

    Q --> R{Admin decision}
    R -->|Approved| S
    R -->|Rejected| T
    T --> U{Resubmit?}
    U -->|Yes D33| V["/organisasi/verifikasi — new pending row; rejected history preserved"]
    V --> Q
    U -->|No| K

    S --> W["/kompetisi/buat — create competition"]
    W --> X["Title, description, domains M:N from domain_expertise D32, structured eligibility D04/D30/D31, free-text requirements D03, registration link, deadline, matchmaking toggle"]
    X --> Y{Save as draft}
    Y -->|OK| Z["/kompetisi/:id/kelola — manage own competition"]
    Z --> AA{Publish?}
    AA -->|Yes| AB["Requirements and eligibility locked after publication D22"]
    AB --> AC["/kompetisi/:id — public; discoverable by all"]
    AA -->|Stay draft| Z

    Z --> AD{Withdraw?}
    AD -->|Yes| AE["Competition withdrawn — no longer public"]

    K --> AF["/profile — edit org profile"]
    K --> AG["View own competitions via /dashboard"]
```

**Key notes:**
- Organization signup does not involve university picker or domain validation (D36 — org unchanged).
- Organization onboarding (`/onboarding/organization`) is a post-signup step, not part of the student flow.
- Verification status controls publishing, not access to dashboard or profile (ORG-01, ORG-03).
- Admin-initiated re-review for already-approved organizations is **TBD** — do not invent unapproved transitions (ORG-05).
- No verification document upload; no server-fetch of evidence URL (D37).

---

### C.4 Admin

```mermaid
flowchart TD
    A(["Admin account — provisioned internally only; never via public registration AUTH-01"]) --> B["/login"]
    B --> C{Account role check}
    C -->|Not admin| D["Redirected to appropriate role shell"]
    C -->|Admin + active| E["/admin — admin dashboard shell"]

    E --> F["/admin/verifikasi — verification request queue"]
    F --> G["View pending verification requests from organizations"]
    G --> H{Review decision}
    H -->|Approve| I["Org becomes verified — can publish competitions ORG-03"]
    H -->|Reject| J["Rejection reason required — org notified and may resubmit D33"]

    E --> K["/admin/kompetisi — published competition list"]
    K --> L{Withdraw problematic publication?}
    L -->|Yes ORG-04| M["Withdraw competition"]
    L -->|No| K

    E --> N["/admin/akun — account management; scope TBD per BL-10"]
    N --> O{Suspend account?}
    O -->|Yes| P["Account suspended — active JWT still denied at query time ARCHITECTURE.md point 5"]
    O -->|No| N
```

**Scope boundary (strictly enforced):**
- Admin cannot self-register (AUTH-01).
- Admin does not get student or org flows via fallback (DESIGN.md §Layar Slice 1 note).
- Admin cannot read all student profiles (SEC-08: *"admin bukan bypass semua data"*).
- Full admin capability matrix is **TBD** pending BL-10 confirmation — additional admin routes/actions are **TBD**.

---

## D. FE Task and PIC Mapping (FE-02 through FE-13)

Source of truth: `docs/PROGRESS_TRACKER.md` §PH-2C. PIC field preserved as-is from tracker.

| Issue | Batch | Status | Dependencies | Scope Summary | PIC |
|---|---|---|---|---|---|
| **FE-02** | F0 | UNKNOWN | FE-01 | React/Vite scaffold, design system tokens, layouts, routing shell, loading/empty/denied/error states. Verify existing scaffold before changing. | UNASSIGNED |
| **FE-03** | F1 | UNKNOWN | FE-02 | Auth screens: student university picker, campus email, mandatory email confirmation. Org signup unchanged. Register/login/logout/email verify/session errors per auth contract. No admin self-register. | UNASSIGNED |
| **FE-04** | F1 | UNKNOWN | FE-02 | Student onboarding and profile: verified university read-only, self-reported status/education (locked sets D30/D31), 0–5 Role Tags grouped by Domain Expertise from DB. CV URL optional on profile, mandatory at apply (D15). No CV upload. | UNASSIGNED |
| **FE-05** | F1 | UNKNOWN | FE-02 | Organization onboarding, profile, verification submission/status, rejection/resubmission. D37: official URL required + optional private evidence URL input. | UNASSIGNED |
| **FE-06** | F1 | UNKNOWN | FE-02 | Competition discovery and details: public Domain Expertise M:N discovery, domain filters, hybrid requirements, strict eligibility explanation, contract states. Public browsing for guests and ineligible students. D38 save/list UI is P2 — requires stable P0 and explicit delivery approval before implementation. | UNASSIGNED |
| **FE-07** | F2 | UNKNOWN | FE-05, FE-06 | Organization competition management: create/publish/manage. Multi-domain selection from `domain_expertise`. Published requirements locked (D22). Verified-org and validation states. | UNASSIGNED |
| **FE-08** | F2 | UNKNOWN | FE-04, FE-06 | Find Team, Create Team and positions: exact role match, mismatch warning (D13), strict eligibility gating (D05). One master Role Tag per position (D14). Fixed capacity, full slot allocation at creation (D24). | UNASSIGNED |
| **FE-09** | F2 | UNKNOWN | FE-08 | Team details and management: active members, leader controls, authorized WhatsApp access via `get_team_contact` RPC only (D34). Empty-slot edit rules (D25), atomic transfer/leave confirmation and failure handling (D27). | UNASSIGNED |
| **FE-10** | F2 | UNKNOWN | FE-04, FE-08, FE-09 | Recruitment inbox and applications: apply/approve/reject, one pending per team (D09), deadline/expiry/cancelled/rejected/reapply states; manual reopen (D17); duplicate-submit and race errors; authorized CV access via `get_student_cv_url` RPC only (D35). | UNASSIGNED |
| **FE-11** | F3 | UNKNOWN | FE-04, FE-05, FE-07, FE-10 | Student and organization dashboards: role-specific data/actions, empty/denied/error states. Competition recommendations per OPEN-REC when resolved. Linked to authorized services during integration. | UNASSIGNED |
| **FE-12** | F3 | UNKNOWN | FE-02, BL-10 contract | Administrator dashboard: only approved admin scope (BL-10 matrix TBD); route/action authorization, verification/moderation flows. BL-10 contract must be approved before implementation scope is final. | UNASSIGNED |
| **FE-13** | F3 | UNKNOWN | FE-03 through FE-12 | Responsive and UI-state completion: mobile/desktop, keyboard/focus, form validation, loading/empty/error/denied state review. No client-only authorization assumption. FE-13 provides responsive and UI-state evidence for INT-08. | UNASSIGNED |

### Proposed Batch Order (from ROADMAP.md Track C)

| Batch | Issues | Prerequisites |
|---|---|---|
| F0 | FE-01 → FE-02 | FE-01 inventory and acceptance before FE-02 scaffold |
| F1 | FE-03, FE-04, FE-05, FE-06 | All require FE-02; use approved contracts and typed mocks |
| F2 | FE-07, then FE-08 → FE-09 → FE-10 | FE-07 needs FE-05/06; FE-08 needs FE-04/06; FE-09 needs FE-08; FE-10 needs FE-04/08/09 |
| F3 | FE-11 and FE-12 → FE-13 | FE-11 needs FE-04/05/07/10 + OPEN-REC resolved; FE-12 needs FE-02 + BL-10 contract; FE-13 needs FE-03–12 |

---

## E. Scope and Open Questions

### Access Matrix

Route guards are UX only. Backend RLS/RPC is the security authority at all times.

| Actor / Account State | Group A Public | Group B Suspended Notice | Group C Onboarding | Group D Core Auth | Group E Admin |
|---|---|---|---|---|---|
| **Guest** (no session) | ✅ | ✗ | ✗ | ✗ | ✗ |
| **Unverified student** (session, unconfirmed or no trusted D36 binding) | ✅ | ✅ (documented use case) | ✗ | ✗ | ✗ |
| **Verified student — no profile** (binding confirmed, no onboarding complete) | ✅ | ✅ | ✅ `/onboarding/student` | ✗ | ✗ |
| **Verified active student — profile complete** | ✅ | ✅ | ✅ (edit via `/profile`) | ✅ All student routes | ✗ |
| **Graduated student** (`student_status = graduated`) | ✅ | ✅ | ✅ (edit via `/profile`) | ✅ Browse + profile; `/tim/buat` and apply blocked D36.6 | ✗ |
| **Organization — no profile** | ✅ | ✅ | ✅ `/onboarding/organization` | ✗ | ✗ |
| **Organization awaiting verification** (profile complete, unverified/pending) | ✅ | ✅ | ✅ (edit via `/profile`) | ✅ `/dashboard`, `/profile`, `/organisasi/verifikasi`; `/kompetisi/buat` blocked ORG-03 | ✗ |
| **Verified organization** | ✅ | ✅ | ✅ (edit via `/profile`) | ✅ All org routes including `/kompetisi/buat` | ✗ |
| **Admin (active)** | ✅ | ✅ | ✗ | ✗ | ✅ |
| **Suspended account (any role, valid JWT)** | ✅ | ✅ Intended use case SEC-06 | ✗ | ✗ | ✗ |

**Sources:** D36 binding requirement — API_CONTRACT.md; graduated restriction — D36.6, ROLE-GRAD (BUSINESS_RULES.md); org unverified cannot publish — ORG-03; admin limited shell — DESIGN.md §Layar Slice 1; suspended enforcement at query time — ARCHITECTURE.md §Auth and RLS point 5.

---

### Open Questions and TBD Items

| ID | Item | Blocking |
|---|---|---|
| TBD-01 | **Named frontend PIC** — UNASSIGNED until human operator confirms GitHub identity | W12 formal closure of FE-01 |
| TBD-02 | **Full admin capability matrix** — pending BL-10 contract approval | FE-12 scope definition |
| TBD-03 | **`/admin/*` capability details** beyond verification review, competition withdrawal, and account suspension | FE-12 |
| TBD-04 | **OPEN-12** — final brand/token/layout approval | FE-02 design system, FE-13 |
| TBD-05 | **OPEN-REC** — competition recommendation ranking, zero-match fallback, tie-breaking and presentation | FE-11 recommendation surface |
| TBD-06 | **D38 bookmark UI (FE-06)** — P2; requires explicit delivery approval and stable P0 before implementation | FE-06 |
| TBD-07 | **`/auth/callback` exact path** — depends on Supabase project configuration and allowlisted callback URL | FE-02/FE-03 |
| TBD-08 | **Admin re-review initiation for already-approved organization** — do not invent unapproved transition (ORG-05) | FE-05/FE-12 |
| TBD-09 | **Route guard redirect targets** — exact destination for each protected group when access is denied | FE-02 scaffold |
| TBD-10 | **`/account-status` active-session behavior** — documented use case is suspended accounts; non-suspended active-session navigation behavior not explicitly resolved in source docs | FE-02 scaffold |

---

### Risks

| Risk | Description | Mitigation |
|---|---|---|
| **Client-only authorization** | Route guards are UX only; backend RLS/RPC is the security authority | Never rely on frontend hiding; test negative/denied states explicitly |
| **Hardcoded secrets** | SUPABASE_URL and anon key must come from env vars only | `.env.example` exists; never use service-role key on frontend |
| **Sensitive field leakage** | `cv_url` and `whatsapp_link` must never appear in broad selects or general profile responses | Use `get_student_cv_url` and `get_team_contact` RPCs only (D35/D34) |
| **Mock contamination** | Typed mocks must be clearly isolated and replaced/disabled for integration | Mark mock mode in development; INT issues own live acceptance |
| **Stale cache on account switch/logout** | Private cache must be cleared on logout or account change | Implement in auth state management (FE-02) |
| **D36 missing states** | All states (unconfirmed, unbound, suspended, session-null, loading, error) must be handled per screen | Cover in FE-03 auth flow and FE-02 layout shell |
| **Supabase email change bypass** | Frontend must not offer email change UI; server enforces immutability (D36.5) | Omit email change from profile edit form in FE-04 |
| **Graduated state UX** | `student_status = graduated` must disable create_team and submit_application with clear message | `GRADUATED_STUDENT` error token display per `src/AGENTS.md` guidance |

---

### D01–D36 Applicability to Frontend

| Decision | Frontend relevance |
|---|---|
| D04/D05 | Eligibility attributes and strict enforcement affect route gating and UI copy |
| D09 | One pending application per team — prevent duplicate-submit in UI; show blocking reason |
| D12/D14 | Exact role match per position; one Role Tag per position — no multi-role picker per position |
| D15 | CV required at apply — gate apply action on cv_url populated |
| D16/D29/D35 | `cv_url` never in broad select; `get_student_cv_url` RPC only |
| D22 | Requirements locked after publish — disable edit controls on published competitions |
| D24/D23 | Full slot allocation at creation; capacity locked — UI enforces at create-team step |
| D30/D31 | Locked literal sets for `student_status`/`education_level` — render as dropdowns, no free text |
| D32 | Domain Expertise from DB `domain_expertise` table, not local config; Role Tags grouped by domain |
| D33 | Verification resubmission creates new pending row — do not overwrite history in UI |
| D34 | `whatsapp_link` via `get_team_contact` RPC only |
| D36 | University picker at signup; email/university immutable; graduated restrictions; unconfirmed gating |
| D36.6 | Graduated blocks `create_team` and `submit_application` — UI-level and RPC error handling |
