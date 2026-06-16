# Implementation Plan: Dashboard Page (Projects List)

## Phase 1: Database & Supabase Integration
- [ ] Task: Extend Supabase schema and types for Projects
    - [ ] Create or verify the `projects` table schema (name, status, agents, last_modified) in Supabase.
    - [ ] Generate/update TypeScript types for the `projects` table.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Database & Supabase Integration' (Protocol in workflow.md)

## Phase 2: Frontend UI Structure
- [ ] Task: Create Next.js Server Component for the Dashboard
    - [ ] Set up the route for the dashboard (e.g., `app/dashboard/page.tsx`).
    - [ ] Migrate the provided HTML/Tailwind from `zephflow_desktop_projects_grid_list.html` to React JSX.
    - [ ] Split UI into smaller reusable components (e.g., Sidebar, Header, ProjectCard, ProjectList).
- [ ] Task: Apply Global Styling
    - [ ] Verify Tailwind configuration includes custom colors, gradients, and fonts matching the template.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Frontend UI Structure' (Protocol in workflow.md)

## Phase 3: Data Integration & SSR
- [ ] Task: Implement SSR Data Fetching
    - [ ] Write a server action or data fetch utility to query the `projects` table.
    - [ ] Pass the fetched data as props to the Dashboard UI components.
    - [ ] Replace hardcoded project data with the dynamic data from Supabase.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Data Integration & SSR' (Protocol in workflow.md)

## Phase 4: Real-Time Updates
- [ ] Task: Setup Supabase Client-Side Subscription
    - [ ] Create a client component (e.g., `RealtimeProjectsWrapper`) or a custom hook to listen for `projects` table changes.
    - [ ] Implement state management to optimistically update the projects list when a real-time event is received.
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Real-Time Updates' (Protocol in workflow.md)

## Phase 5: Testing & Review
- [ ] Task: CI/CD & Automated Testing
    - [ ] Ensure tests and linters pass on the new code.
- [ ] Task: Agent Reviews
    - [ ] Run Security/Quality agent review.
    - [ ] Run Specification Validator review.
- [ ] Task: Conductor - User Manual Verification 'Phase 5: Testing & Review' (Protocol in workflow.md)
