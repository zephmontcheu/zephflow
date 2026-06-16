# Implementation Plan: Light/Dark Mode Toggle

## Phase 1: Setup Theme Provider & Storage
- [x] Task: Implement Theme Context
    - [x] Install `next-themes` (or implement a custom cookie-based provider) to manage theme state and SSR.
    - [x] Create a `ThemeProvider` component and wrap the application in `app/layout.tsx`.
    - [x] Ensure the provider correctly reads the initial theme from cookies to prevent FOUC (Flash of Unstyled Content).

## Phase 2: Create Theme Toggle UI Component
- [x] Task: Build the Theme Toggle
    - [x] Create a `ThemeToggle` component (e.g., using lucide-react Sun/Moon icons).
    - [x] Connect the component to the theme context to allow switching between `light`, `dark`, and `system`.
    - [x] Integrate the `ThemeToggle` component into the Header/Top Navigation bar.

## Phase 3: Implement Light Mode Styling
- [x] Task: Update CSS Variables
    - [x] Modify `app/globals.css` to define light mode color palette variables.
    - [x] Ensure Tailwind CSS is configured correctly to use the `dark` class strategy if it isn't already.

## Phase 4: Testing & Review
- [x] Task: Quality Assurance
    - [x] Test the toggle in the UI across different states (light, dark, system).
    - [x] Verify that the theme persists across page reloads using cookies.
    - [x] Run `npm run lint` and `npm run build` to ensure no hydration or compilation errors.
