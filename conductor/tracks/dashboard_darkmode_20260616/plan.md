# Implementation Plan: Dashboard Dark Mode Visual Fix

## Phase 1: Setup
- [ ] Task: Create bugfix branch `bugfix/dashboard_darkmode_20260616-visual-fix`
- [ ] Task: Run dev server and toggle dark mode on `/dashboard` to observe current broken styling

## Phase 2: Implementation
- [ ] Task: Identify where `.glass-panel` and text classes are defined globally or locally on the dashboard
- [ ] Task: Update the CSS/Tailwind utilities to include dark mode (`dark:`) variants for the `.glass-panel` background color and borders
- [ ] Task: Update text components on the dashboard to use appropriate text contrast in dark mode (e.g., `dark:text-on-surface`)
- [ ] Task: Validate the changes visually by toggling light/dark mode

## Phase 3: Review & Validation
- [ ] Task: Run automated tests and linters
- [ ] Task: Request cross-agent reviews (Security/Quality agent and Specification Validator)
- [ ] Task: Trigger Human-in-the-Loop review for final approval
