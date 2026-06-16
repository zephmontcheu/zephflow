# Specification: Fix Dashboard UI and Layout

## Overview
The dashboard page is currently experiencing widespread visual and layout issues. The user reports that the UI looks "messy," affecting all major components including the Sidebar, Header, Stats Overview, Active Projects, Live Stream, and general page spacing. This suggests a potential issue with CSS loading, Tailwind configuration, missing global styles, or structural layout defects.

## Functional Requirements
- Identify and resolve the root cause of the "messy" UI rendering on the `/dashboard` route.
- Ensure all dashboard components (Sidebar, Header, Stats Overview, Active Projects, Live Stream) render correctly and align with the intended design system.
- Verify that global CSS, fonts, and Tailwind utilities are properly loaded and applied to the dashboard components.

## Acceptance Criteria
- The dashboard page layout is structurally sound and no longer looks "messy."
- The Sidebar and Header navigation render with correct positioning and spacing.
- The Stats Overview, Active Projects, and Live Stream sections align properly within the main content canvas without overlapping.
- The design matches the high-fidelity mockups (e.g., `stitch/html/main_dashboard_overview.html`).
- The page is fully responsive across desktop and mobile views.

## Out of Scope
- Adding new features or altering the underlying data fetching logic.
- Redesigning components beyond fixing the current layout regressions.
