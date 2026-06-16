# Specification: Dashboard Dark Mode Visual Fix

## Overview
This track addresses visual bugs on the dashboard page (`/dashboard`) that occur when dark mode is enabled. Specifically, the glass panel components have inappropriate background styling and unreadable text in dark mode.

## Functional Requirements
- **Glass Panels:** The `.glass-panel` utility or components using it on the dashboard must have a dark-mode compatible background (e.g., lower opacity, different border colors) so they suit the dark aesthetic.
- **Text Visibility:** Text placed over or within glass panels on the dashboard must contrast sufficiently with the background in dark mode to be easily readable.
- **Toggle Support:** The dashboard must seamlessly support toggling between light and dark modes without visual regressions.

## Acceptance Criteria
- [ ] Navigating to `/dashboard` and toggling dark mode results in visually distinct and appropriate styling for all glass panels.
- [ ] All text on the dashboard remains readable with sufficient contrast in both light and dark modes.

## Out of Scope
- Redesigning the entire dashboard layout.
- Making structural HTML changes to the dashboard components.
