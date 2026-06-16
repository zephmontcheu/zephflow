# Implementation Plan: 2-State Theme Toggle

## Phase 1: Update Theme Provider Logic
- [x] Task: Modify next-themes provider setup
    - [x] Locate the `ThemeProvider` component (e.g., `app/providers.tsx` or `components/ThemeProvider.tsx`).
    - [x] Ensure `enableSystem` is correctly configured so that the initial load falls back to system theme.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Update Theme Provider Logic' (Protocol in workflow.md)

## Phase 2: Update UI Component
- [x] Task: Modify the ThemeToggle component
    - [x] Locate the existing theme toggle button (e.g., in `Sidebar.tsx`, `Header.tsx`, or `ThemeToggle.tsx`).
    - [x] Remove the "System" option from the UI state dropdown/menu.
    - [x] Update the click handler to toggle strictly between `dark` and `light` states.
    - [x] Ensure the correct icon (Sun/Moon) is displayed based on the current resolved theme.
- [x] Task: Conductor - User Manual Verification 'Phase 2: Update UI Component' (Protocol in workflow.md)

## Phase 3: Testing & Review
- [ ] Task: CI/CD Checks
    - [ ] Run test suite (`npm run test`) to ensure no regressions.
    - [ ] Run linter (`npm run lint`).
    - [ ] Trigger cross-agent reviews (Security/Quality, Spec Validator).
- [x] Task: Git Commit
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Testing & Review' (Protocol in workflow.md)
