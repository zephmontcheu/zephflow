# Implementation Plan: 2-State Theme Toggle

## Phase 1: Update Theme Provider Logic
- [ ] Task: Modify next-themes provider setup
    - [ ] Locate the `ThemeProvider` component (e.g., `app/providers.tsx` or `components/ThemeProvider.tsx`).
    - [ ] Ensure `enableSystem` is correctly configured so that the initial load falls back to system theme.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Update Theme Provider Logic' (Protocol in workflow.md)

## Phase 2: Update UI Component
- [ ] Task: Modify the ThemeToggle component
    - [ ] Locate the existing theme toggle button (e.g., in `Sidebar.tsx`, `Header.tsx`, or `ThemeToggle.tsx`).
    - [ ] Remove the "System" option from the UI state dropdown/menu.
    - [ ] Update the click handler to toggle strictly between `dark` and `light` states.
    - [ ] Ensure the correct icon (Sun/Moon) is displayed based on the current resolved theme.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Update UI Component' (Protocol in workflow.md)

## Phase 3: Testing & Review
- [ ] Task: Validate functionality
    - [ ] Verify that first load without preference correctly falls back to system theme.
    - [ ] Verify that clicking the button switches to the alternate theme.
    - [ ] Ensure the "System" option is completely removed from the UI.
- [ ] Task: CI/CD Checks
    - [ ] Run test suite (`npm run test`) to ensure no regressions.
    - [ ] Run linter (`npm run lint`).
    - [ ] Trigger cross-agent reviews (Security/Quality, Spec Validator).
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Testing & Review' (Protocol in workflow.md)
