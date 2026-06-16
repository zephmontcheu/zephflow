# Specification: 2-State Theme Toggle

## Overview
The goal of this track is to modify the existing theme toggle button to only switch between "Dark" and "Light" modes. The button will no longer have a third "System" state.

## Functional Requirements
- The theme toggle button must act strictly as a binary switch (Dark <-> Light).
- On initial load, the application must look at the user's OS system preference to determine the initial theme (Dark or Light).
- Once the user clicks the toggle button, it explicitly sets the theme to the alternate state (e.g., if the system is light, clicking switches it to dark) and saves this preference.
- The "System" option icon/button must be completely removed from the UI.

## Non-Functional Requirements
- Maintain smooth transitions between themes.
- Ensure the selected theme is persisted in local storage or the user's session.

## Acceptance Criteria
- Clicking the theme toggle switches only between Dark and Light modes.
- There is no longer a third "System" option visible in the theme toggle UI.
- The initial state correctly matches the OS system preference.
- The user's manual selection overrides the system preference on subsequent visits.

## Out of Scope
- Redesigning the entire theme system or color palette.
