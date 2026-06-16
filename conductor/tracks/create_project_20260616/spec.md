# Specification: Create Project Page

## Overview
Implement the "Create Project" page for Zephflow based on the provided HTML mockup (`zephflow_create_project_tasks.html`). This page will serve as the entry point for users to define their intelligent workflows, specifying project identity, task details, and selecting predefined workflows.

## Functional Requirements
1. **Routing:** The page should be accessible at `/projects/new`.
2. **UI Components:**
   - **Side Navbar:** Include the sidebar for navigation (Projects, Agents, Workflow, Cloud, Usage, Settings).
   - **Top Navbar:** Include the search bar, notifications, help, and user profile placeholder.
   - **Project Identity Section:** Input fields for "Project Name" and "Description (Optional)".
   - **Task Editor Section:** Textarea for "Task Definition", attachment button, model selection dropdown (e.g., GPT-4o), and a "Start" button.
   - **Predefined Workflows Section:** Render buttons for predefined workflows (Auto, Fix a bug, Spec first, Requirements first, Multi-model) with their respective icons and styling.
3. **Submission Handling:**
   - When the user clicks the "Start" button, the system should capture the entered project name, description, and task definition.
   - The data should be saved as a new project record in the Supabase database.
   - Upon successful creation, the user should be navigated to the newly created project's workflow view.

## Non-Functional Requirements
- **Styling:** Adhere strictly to the Tailwind CSS design provided in the mockup, utilizing the existing color palette (glass-border, electric-aura, sunset-vibe, etc.) and typography (Inter font). Use the `dark` mode/glassmorphism design language as demonstrated in the provided HTML.
- **Responsiveness:** Ensure the layout adjusts appropriately for different screen sizes, matching the mockup's responsive behavior (e.g., hiding sidebar on smaller screens, adjusting input widths).
- **Framework:** Utilize Next.js (React) structure with Server Components/Client Components where appropriate.

## Acceptance Criteria
- [ ] User can navigate to `/projects/new` and view the "Create Project" UI.
- [ ] The UI accurately matches the provided `zephflow_create_project_tasks.html` design.
- [ ] Entering project details and clicking "Start" creates a new entry in Supabase.
- [ ] After successful project creation, the user is redirected to the project workflow view.

## Out of Scope
- Implementing the logic to handle the specific "Predefined Workflows" selections (they will just be static UI buttons for now).
- Implementing full user authentication functionality for the profile icon in the header (placeholder only).
- Functioning search, notification, and help buttons in the header.
