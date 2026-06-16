# Implementation Plan: Dashboard Page

## Phase 1: Setup & Routing
- [ ] Task: Set up Dashboard Route
    - [ ] Create `frontend/src/app/dashboard/page.tsx` (or equivalent depending on routing setup).
    - [ ] Implement layout structure for the dashboard.
- [ ] Task: Implement Authentication Protection
    - [ ] Add Supabase Auth middleware or server-side session check for `/dashboard`.
    - [ ] Implement redirect to `/login` if no session is found.
    - [ ] Update login logic to route to `/dashboard` upon successful authentication.

## Phase 2: UI Implementation
- [ ] Task: Implement Navigation Components
    - [ ] Extract SideNavBar and TopNavBar from the Stitch HTML mockup.
    - [ ] Create reusable React components for SideNavBar and TopNavBar.
- [ ] Task: Implement Dashboard Components
    - [ ] Create Stats Overview component (Active Projects, Tokens, Agent Health).
    - [ ] Create Active Projects list component.
    - [ ] Create Live Stream component.
- [ ] Task: Assemble Dashboard Page
    - [ ] Integrate all components into the dashboard page.
    - [ ] Apply Tailwind CSS classes from the Stitch HTML mockup to ensure exact match.

## Phase 3: Data Integration
- [ ] Task: Connect Stats & Projects to Supabase
    - [ ] Create Supabase queries to fetch stats (projects count, tokens, health).
    - [ ] Create Supabase queries to fetch active projects data.
    - [ ] Integrate fetched data into the Stats Overview and Active Projects components.
- [ ] Task: Implement Live Stream Real-time Subscription
    - [ ] Set up Supabase real-time channel subscription for workflow events.
    - [ ] Update Live Stream component state when new events are received.
    - [ ] Ensure proper cleanup of the subscription on component unmount.

## Phase 4: Testing & Validation
- [ ] Task: CI Checks
    - [ ] Run linter and tests to verify no regressions.
- [ ] Task: Cross-Agent Reviews
    - [ ] Trigger Security/Quality agent review.
    - [ ] Trigger Specification Validator review.
