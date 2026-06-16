# Specification: Move Project Page to /projects

## Overview
The goal of this track is to migrate the existing project management page from the `/dashboard` route to a new `/projects` route. The `/dashboard` route will be kept as a separate landing page.

## Functional Requirements
- Create a new route at `/projects` that serves the project management page.
- Remove the project management specific functionality from the `/dashboard` route.
- Keep the `/dashboard` route accessible as a separate landing page.
- Update all navigation links (e.g., in the Sidebar and Header) to point to `/projects` instead of `/dashboard` for project-related views.
- Update any API routes, data fetching paths, or backend references that might rely on the `/dashboard` path for project data.

## Non-Functional Requirements
- Rename related components, files, and directories to match the new `projects` naming convention to maintain code clarity and organization.
- Ensure the migration does not introduce any broken links or missing data on either `/dashboard` or `/projects`.

## Acceptance Criteria
- User can navigate to `/projects` and see the project management interface previously at `/dashboard`.
- User can navigate to `/dashboard` and see a separate landing page.
- Clicking "Projects" in the sidebar/navigation directs the user to `/projects`.
- All automated tests continue to pass.

## Out of Scope
- Adding new features to the project management page (this is strictly a migration/refactoring task).
