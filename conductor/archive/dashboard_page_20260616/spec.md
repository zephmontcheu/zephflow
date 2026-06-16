# Specification: Dashboard Page Implementation

## Overview
Implement the main dashboard page for the Zephflow application. The UI must be identical to the provided `stitch/html/main_dashboard_overview.html` mockup. It should serve as the initial landing page for authenticated users directly after login. 

## Functional Requirements
1. **Authentication & Routing:**
   - The dashboard must be accessible only to authenticated users.
   - If an unauthenticated user attempts to access the dashboard, they must be redirected to the login page immediately.
   - Upon successful login, the user should be routed directly to the dashboard.
2. **Data Integration (Supabase):**
   - The dashboard must connect to real Supabase data to populate metrics (Active Projects, Total Tokens, Agent Health).
   - "Active Projects" section must reflect actual projects from the database.
3. **Live Stream Real-time Updates:**
   - Implement real-time Supabase subscriptions for the "Live Stream" sidebar to display live agent workflow updates.
   
## Non-Functional Requirements
- **UI/UX:** The layout, styling, and animations must exactly match the `stitch/html/main_dashboard_overview.html` design, utilizing Tailwind CSS and the defined "High-Tech & Futuristic" dark mode design in the project's tech stack.
- **Performance:** Real-time subscriptions should be efficiently managed to prevent memory leaks and unnecessary re-renders.

## Acceptance Criteria
- User is redirected to login if not authenticated.
- User is routed to the dashboard after a successful login.
- Dashboard UI perfectly matches the Stitch HTML mockup.
- Dashboard displays live, real data from Supabase for stats and projects.
- Live Stream sidebar updates in real-time as new events occur via Supabase subscriptions.

## Out of Scope
- Creating new agents or pipelines from the dashboard (only UI buttons will be implemented without underlying creation logic unless already existing).
