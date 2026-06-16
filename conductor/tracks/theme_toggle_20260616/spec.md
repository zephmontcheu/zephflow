# Specification: Light/Dark Mode Toggle

## Overview
Implement a theme toggle in the application to switch between "High-Tech & Futuristic" dark mode and a light mode. The theme preference will be persisted using cookies to ensure SSR compatibility and prevent hydration flashes.

## Functional Requirements
- **Theme Toggle Component:** A switch/button located in the Header/Top Navigation bar to change the theme.
- **Theme State:** 
  - Supports three states: `light`, `dark`, and `system`.
  - By default, the application should follow the user's OS preference (`system`).
  - Users can manually override this preference using the toggle.
- **Persistence:**
  - The user's preference must be stored in a cookie.
  - The Next.js server must read this cookie on initial load to inject the correct theme class (`dark` or `light`) into the HTML body/root, preventing FOUC (Flash of Unstyled Content).

## Non-Functional Requirements
- **SSR Compatibility:** Must not cause hydration mismatches between the server-rendered HTML and client-side React tree.
- **Styling:** Use Tailwind CSS dark mode (`darkMode: 'class'`) to handle styling changes smoothly.

## Out of Scope
- Redesigning the entire color palette (will rely on Tailwind's existing invert/dark utilities or specific light mode CSS variables).
- Synchronizing theme state across different devices via the database.
