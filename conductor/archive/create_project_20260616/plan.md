# Implementation Plan: Create Project Page

## Phase 1: Setup & Routing
- [x] Task: Create feature branch `feature/create_project_20260616-create-project-page`
- [x] Task: Scaffold the `/projects/new` route in Next.js.
    - [x] Create `app/projects/new/page.tsx` (or equivalent pages directory structure).
- [x] Task: Extract theme config.
    - [x] Update `tailwind.config.ts` with the custom colors, fonts, and box-shadows defined in the HTML mockup.
    - [x] Create/update `app/globals.css` with the custom utility classes (`.glass-panel-1`, `.input-glass`, etc.).

## Phase 2: UI Component Implementation
- [x] Task: Build Layout Components.
    - [x] Implement the `SideNavBar` component.
    - [x] Implement the `TopNavBar` component.
    - [x] Apply layout wrapping to the new page.
- [x] Task: Build Page Components.
    - [x] Create `ProjectIdentity` section (inputs for name and description).
    - [x] Create `TaskEditor` section (textarea, attachments, model selector, Start button).
    - [x] Create `PredefinedWorkflows` section (buttons).
- [x] Task: Integrate UI components into `app/projects/new/page.tsx`.
    - [x] Assemble all sections matching the HTML layout.

## Phase 3: Supabase Integration & Form Handling
- [x] Task: Create database interaction layer.
    - [x] Implement a Supabase client function (e.g., Server Action or API route) to insert a new project record.
- [x] Task: Wire up the "Start" button logic.
    - [x] Capture input state (Project Name, Description, Task Definition).
    - [x] Call the Supabase insert function on form submission.
    - [x] Handle loading state and success redirection to the project workflow view.

## Phase 4: Review & Validation
- [x] Task: Run CI/CD tools (Linters and Tests).
- [ ] Task: Cross-Agent Reviews (Security/Quality & Specification Validator).
- [ ] Task: Human-in-the-Loop review via UI.
- [ ] Task: Conductor - User Manual Verification 'Review & Validation' (Protocol in workflow.md)
