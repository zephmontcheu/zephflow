# Implementation Plan: Light/Dark Mode Toggle

## Phase 1: Setup Theme Provider & Storage
- [ ] Task: Implement Theme Context
    - [ ] Install `next-themes` (or implement a custom cookie-based provider) to manage theme state and SSR.
    - [ ] Create a `ThemeProvider` component and wrap the application in `app/layout.tsx`.
    - [ ] Ensure the provider correctly reads the initial theme from cookies to prevent FOUC (Flash of Unstyled Content).

## Phase 2: Create Theme Toggle UI Component
- [ ] Task: Build the Theme Toggle
    - [ ] Create a `ThemeToggle` component (e.g., using lucide-react Sun/Moon icons).
    - [ ] Connect the component to the theme context to allow switching between `light`, `dark`, and `system`.
    - [ ] Integrate the `ThemeToggle` component into the Header/Top Navigation bar.

## Phase 3: Implement Light Mode Styling
- [ ] Task: Update CSS Variables
    - [ ] Modify `app/globals.css` to define light mode color palette variables.
    - [ ] Ensure Tailwind CSS is configured correctly to use the `dark` class strategy if it isn't already.

## Phase 4: Testing & Review
- [ ] Task: Quality Assurance
    - [ ] Test the toggle in the UI across different states (light, dark, system).
    - [ ] Verify that the theme persists across page reloads using cookies.
    - [ ] Run `npm run lint` and `npm run build` to ensure no hydration or compilation errors.
