# Implementation Plan: Move Project Page to /projects

## Phase 1: Route & Component Migration
- [x] Task: Create new `/projects` route
    - [x] Create directory structure for `/projects` route (e.g., `app/projects/page.tsx`).
    - [x] Move the existing project management UI components from `/dashboard` to `/projects`.
    - [x] Rename components and files to match the 'projects' naming convention.
- [x] Task: Update the `/dashboard` route
    - [x] Remove project management specific functionality and imports.
    - [x] Ensure `/dashboard` serves as a clean landing page.

## Phase 2: Navigation & References Update
- [x] Task: Update navigation links
    - [x] Update Sidebar, Header, and any other global navigation to point "Projects" links to `/projects`.
    - [x] Verify there are no dead links pointing to the old `/dashboard` project view.
- [x] Task: Update Data Fetching and API Routes
    - [x] Check API routes for any tight coupling to `/dashboard` and update if necessary.
    - [x] Update any data fetching hooks or functions that referenced the old structure.

## Phase 3: Review & Validation
- [x] Task: Automated Testing & Linting
    - [x] Run test suite and ensure all tests pass.
    - [x] Run linters and fix any issues.
- [ ] Task: Cross-Agent Reviews
    - [ ] Request Security/Quality agent review.
    - [ ] Request Specification Validator review.
- [ ] Task: Human-in-the-Loop Approval
    - [ ] Request human approval for the changes via the UI before preparing the PR.
