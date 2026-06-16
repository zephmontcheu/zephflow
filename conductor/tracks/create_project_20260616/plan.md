# Implementation Plan: Create Project Page

## Phase 1: Setup & Routing
- [ ] Task: Create feature branch `feature/create_project_20260616-create-project-page`
- [ ] Task: Scaffold the `/projects/new` route in Next.js.
    - [ ] Create `app/projects/new/page.tsx` (or equivalent pages directory structure).
- [ ] Task: Extract theme config.
    - [ ] Update `tailwind.config.ts` with the custom colors, fonts, and box-shadows defined in the HTML mockup.
    - [ ] Create/update `app/globals.css` with the custom utility classes (`.glass-panel-1`, `.input-glass`, etc.).

## Phase 2: UI Component Implementation
- [ ] Task: Build Layout Components.
    - [ ] Implement the `SideNavBar` component.
    - [ ] Implement the `TopNavBar` component.
    - [ ] Apply layout wrapping to the new page.
- [ ] Task: Build Page Components.
    - [ ] Create `ProjectIdentity` section (inputs for name and description).
    - [ ] Create `TaskEditor` section (textarea, attachments, model selector, Start button).
    - [ ] Create `PredefinedWorkflows` section (buttons).
- [ ] Task: Integrate UI components into `app/projects/new/page.tsx`.
    - [ ] Assemble all sections matching the HTML layout.

## Phase 3: Supabase Integration & Form Handling
- [ ] Task: Create database interaction layer.
    - [ ] Implement a Supabase client function (e.g., Server Action or API route) to insert a new project record.
- [ ] Task: Wire up the "Start" button logic.
    - [ ] Capture input state (Project Name, Description, Task Definition).
    - [ ] Call the Supabase insert function on form submission.
    - [ ] Handle loading state and success redirection to the project workflow view.

## Phase 4: Review & Validation
- [ ] Task: Run CI/CD tools (Linters and Tests).
- [ ] Task: Cross-Agent Reviews (Security/Quality & Specification Validator).
- [ ] Task: Human-in-the-Loop review via UI.
- [ ] Task: Conductor - User Manual Verification 'Review & Validation' (Protocol in workflow.md)
