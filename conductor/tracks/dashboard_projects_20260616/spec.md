# Specification: Dashboard Page (Projects List)

## Overview
Implement the dashboard page that users see after a successful login. This page will display a list of active and past projects in a grid/list format as per the provided HTML template (`zephflow_desktop_projects_grid_list.html`). The dashboard will serve as the central hub for monitoring autonomous workflows.

## Functional Requirements
- **UI Implementation**: Convert the provided static HTML/Tailwind template into a Next.js React component (Server Component) with the "High-Tech & Futuristic" aesthetic.
- **Data Fetching**: Use Next.js Server-Side Rendering (SSR) via the App Router to fetch the initial projects list directly from the database.
- **Real-Time Updates**: Implement Supabase real-time subscriptions on the client to instantly update project statuses (Active, Blocked, Paused) without requiring a manual page refresh.
- **Data Model Integration**: Retrieve and map the following fields from the database: Project Name, Status, Assigned Agents list, and Last Modified timestamp.

## Non-Functional Requirements
- **Performance**: The page must load quickly utilizing SSR.
- **Design System**: Maintain the custom Tailwind configuration, dark mode styling ("High-Tech & Futuristic"), and glassmorphism panel effects defined in the HTML.
- **Clean Architecture**: Adhere to the Next.js App Router conventions and the project's styling guidelines.

## Acceptance Criteria
- [ ] A user is redirected to the dashboard upon successful login.
- [ ] The dashboard visually matches the provided HTML template and images perfectly.
- [ ] The projects list correctly fetches initial data from Supabase via Next.js SSR.
- [ ] Changing a project's status in the database automatically reflects on the dashboard in real-time via Supabase subscriptions.
- [ ] The UI gracefully displays the appropriate icons/tags based on project status and assigned agents.

## Out of Scope
- Creating a new project (the "New Project" button will be mocked or linked later).
- Detailed project views (clicking a project will not be implemented in this track).
- Advanced filtering and sorting functionalities (UI placeholders only).
