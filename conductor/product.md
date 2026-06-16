# Initial Concept

The project aims to build an Autonomous Multi-Agent Orchestration Platform (Plateforme d'Orchestration Multi-Agents Autonomes). The platform will feature a User Interface (UI) where each agent corresponds to a task executed via a CLI (such as agycli or claude code cli). The UI will monitor execution in real time, display logs, and allow human intervention when an agent requests validation.

Key functionalities include:
1. **Spec-Driven Workflows:** Ingestion of Markdown PRDs to plan and execute tasks, with agents validating specs against existing code.
2. **Multi-Agent and Multi-Model Orchestration:** Dynamic assignment of tasks to the most optimal LLMs (e.g., Claude 3.5 Sonnet for planning, faster models for coding), running tasks in parallel sandboxes, and conducting cross-agent code reviews (Developer, Security/Quality Reviewer, Specification Validator).
3. **Integrated Automation:** Autonomous feedback loops running tests and linters, applying fixes iteratively, and supporting CI/CD triggers (webhooks, PRs, Jira).
4. **Multi-Repo Intelligence:** Understanding dependencies across multiple repositories and coordinating code changes across them.

# Product Guide

## Overview
An Autonomous Multi-Agent Orchestration Platform designed to execute software development workflows driven by Markdown specifications. The system leverages multiple LLMs (e.g., Claude 3.5 Sonnet for planning, faster models for coding) and orchestrates concurrent agents across isolated sandboxes.

## Target Audience
Lead Developers, System Architects, and Technical Product Managers looking to automate spec-to-code pipelines, enforce cross-agent code reviews, and scale development securely.

## Key Features
- **Spec-Driven Workflows:** Ingestion of functional specifications (PRDs) to automatically generate and execute development plans.
- **Agent Orchestration:** Dynamic assignment of agents to specialized tasks (Developer, Security Reviewer, Spec Validator) with real-time conflict resolution.
- **Interactive UI:** A high-level Kanban/Workflow view displaying agent progress, real-time expandable logs, and task statuses.
- **Human-in-the-Loop Validation:** Chat/Notification style prompts allowing users to quickly review and approve agent actions directly within the UI.
- **Integrated Automation:** Continuous feedback loops for compiling, linting, testing, and applying automatic fixes upon failures.
- **Multi-Repo Intelligence:** Seamless understanding and coordinated code propagation across multiple dependent repositories.

## Deployment Strategy
- **Hybrid Architecture:** A cloud-hosted UI and orchestration layer combined with self-hosted local agents/runners to ensure data privacy and direct local repository access.
