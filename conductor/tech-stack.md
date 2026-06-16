# Technology Stack

## Frontend
- **Framework:** Next.js (React) - For robust server-side rendering, routing, and UI state management.
- **Styling:** Tailwind CSS - For rapid UI development, adhering to the established "High-Tech & Futuristic" dark mode design.

## Backend & Orchestration
- **API & Orchestration Server:** Node.js (Next.js API routes or Express) - To handle webhook triggers and manage agent life cycles.
- **Agent Execution Environment:** Python - Utilizing isolated sandboxes/Docker containers for running LLM scripts (Anthropic SDK) due to its strong AI ecosystem.

## Database & Services
- **Database & Real-time:** Supabase (PostgreSQL) - Used for persistent storage of workflows, agent logs, and real-time UI updates.
- **Authentication:** Supabase Auth - For securing access to the orchestration platform.

## Infrastructure
- **Sandboxing:** Docker - For executing each agent securely in ephemeral, isolated environments.
