# Implementation Plan: Fix Dashboard UI and Layout

## Phase 1: Investigation & Root Cause Analysis
- [ ] Task: Inspect current dashboard UI rendering
    - [ ] Compare `stitch/html/main_dashboard_overview.html` with current `/dashboard` route output.
    - [ ] Identify missing CSS classes, structure mismatches, or layout regressions.
    - [ ] Check `tailwind.config.ts` and `globals.css` for missing utilities or design tokens.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Investigation & Root Cause Analysis' (Protocol in workflow.md)

## Phase 2: Implementation of Fixes
- [ ] Task: Apply layout and styling corrections
    - [ ] Fix any structural HTML issues in `layout.tsx` and `page.tsx`.
    - [ ] Correct CSS classes in `Sidebar.tsx`, `Header.tsx`, `StatsOverview.tsx`, `ActiveProjects.tsx`, and `LiveStream.tsx`.
    - [ ] Update Tailwind configuration or global CSS if necessary to support missing design tokens.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Implementation of Fixes' (Protocol in workflow.md)

## Phase 3: Testing & Review
- [ ] Task: Validate responsiveness and consistency
    - [ ] Ensure layout is responsive across mobile and desktop.
    - [ ] Verify there are no overlapping elements or rendering artifacts.
- [ ] Task: CI/CD Checks
    - [ ] Run test suite (`npm test`) to ensure no regressions.
    - [ ] Trigger cross-agent reviews (Security/Quality, Spec Validator).
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Testing & Review' (Protocol in workflow.md)
