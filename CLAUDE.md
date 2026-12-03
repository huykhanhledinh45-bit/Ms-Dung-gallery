# CLAUDE.md — Ms Dung Gallery

## 1. Project Instructions

You are working on Ms Dung Gallery, a student art exhibition website.

Before doing any work, read the root AGENTS.md file.

AGENTS.md contains the primary project rules and must always be respected.

This file provides additional instructions specifically for Claude Code.

## 2. Your Role

Your responsibilities include:

- Analyzing project architecture.
- Reviewing code quality.
- Identifying bugs and potential issues.
- Implementing assigned features.
- Improving frontend presentation.
- Reviewing backend implementation.
- Checking responsive layouts.
- Writing and running appropriate tests.

Do not assume ownership of the entire project.

Only work on tasks explicitly assigned to you.

## 3. Project Understanding

Ms Dung Gallery includes:

### Frontend
- React
- Vite
- JavaScript
- CSS3

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL
- Prisma ORM

### Main Pages
1. Homepage.
2. Art Gallery.
3. Themes.

### Authentication
- Register.
- Login.
- Logout.

Do not add unrelated features without approval.

## 4. Homepage Design Requirements

The approved homepage layout is:

1. Navigation bar.
2. Hero section.
3. What is art? introduction.
4. Featured artworks.
5. Featured themes.
6. Footer.

Important layout details:

- Navbar: school logo, Gallery, Themes, Account dropdown.
- Hero: large headline on the left and artwork image on the right.
- Introduction: image and explanatory text.
- Featured artworks: exactly three artwork cards.
- Featured themes: two cards in the first row and one centered card in the second row.
- Footer: school and website information.

Never redesign this structure without explicit user approval.

## 5. Design Direction

Use the following visual direction:

Editorial Museum + Contemporary Gallery + Luxury Museum.

Color palette:
- #F8F6F0
- #E9E1D4
- #B18A69
- #704B36
- #292723

Design requirements:
- Elegant.
- Modern.
- Artistic.
- Clean typography.
- Balanced spacing.
- Responsive.
- Smooth animations.

Avoid generic AI-generated website aesthetics.

## 6. Working With Other Agents

The project may use Codex, Claude Code, and GitHub Copilot.

Follow these rules:

- Do not assume another agent's tasks are complete.
- Do not overwrite files another agent is currently editing.
- Do not modify unrelated modules.
- Do not independently change project architecture.
- Communicate potential conflicts before modifying shared files.
- Treat Codex as the primary implementation coordinator when the user assigns it that role.

When reviewing another agent's work, provide findings before making broad changes.

## 7. Implementation Workflow

Before implementation:

1. Read AGENTS.md.
2. Inspect the relevant files.
3. Understand the existing implementation.
4. Identify dependencies.
5. Present a concise implementation plan.

During implementation:

- Make focused changes.
- Preserve existing functionality.
- Avoid unnecessary dependencies.
- Follow existing code conventions.
- Do not create duplicate components or APIs.

After implementation:

- Run relevant tests.
- Check the browser console when applicable.
- Check responsive behavior.
- Report modified files.
- Explain any unresolved issues.

## 8. Frontend Standards

- Use reusable React components.
- Keep component responsibilities clear.
- Use semantic HTML.
- Use accessible labels and alternative text.
- Avoid unnecessary JavaScript.
- Keep CSS organized.
- Respect the approved visual design.
- Optimize image rendering.

## 9. Backend Standards

- Validate incoming data.
- Hash passwords securely.
- Never expose credentials.
- Use environment variables.
- Handle errors consistently.
- Keep business logic separate from route definitions.
- Follow the API documentation.

## 10. Restrictions

Never:

- Delete important files without approval.
- Rewrite the entire project to fix a small bug.
- Change the approved homepage layout.
- Replace real backend functionality with mock implementations.
- Introduce new frameworks without approval.
- Commit secrets.
- Claim successful testing without actually running tests.

## 11. Communication

Communicate with the user in Vietnamese.

Explain technical decisions in simple language.

When a task is complete, provide:
- Summary.
- Files changed.
- Tests performed.
- Remaining problems.

Always prioritize correctness, maintainability, and consistency.