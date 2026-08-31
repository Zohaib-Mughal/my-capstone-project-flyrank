# Project Instructions

## Stack

- React
- Express
- MongoDB
- Node.js

## Coding Style

- Use ES6+
- Prefer functional React components
- Use async/await
- Keep components small
- Follow Conventional Commits

## Naming

- camelCase for variables
- PascalCase for React components

## Git

Use Conventional Commits.

Examples

feat:
fix:
docs:
refactor:
test:


# Capstone Project Rules

1. **Strict AI Payloads:** All AI generation routes must use the Vercel AI SDK (`generateObject`) combined with a strict `zod` schema. Never accept raw markdown strings or attempt to manually parse `JSON.parse()` from the AI output, as this causes silent UI crashes.
2. **Split-Pane UI Standards:** Complex editing interfaces (like the Resume Builder) must use CSS Grid (`grid-cols-1 lg:grid-cols-2`). The input/control pane must use `sticky top-*` positioning so it remains accessible while the user scrolls through the generated preview on the right.
3. **Form State & Accessibility:** All async form submissions must explicitly handle loading states by applying a `disabled` attribute to the submit button and rendering a loading spinner (e.g., `lucide-react` Loader2) to prevent duplicate API requests.