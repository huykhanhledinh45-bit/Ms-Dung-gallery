# AGENTS.md — Ms Dung Gallery

## 1. PROJECT OVERVIEW

Ms Dung Gallery is a student art exhibition website designed to introduce, display, and celebrate student artwork.

The website should feel like a professional art museum while maintaining a youthful and creative identity.

Primary goals:
- Create an elegant and modern art gallery experience.
- Showcase student artwork.
- Organize artwork into different themes.
- Provide simple user registration and login.
- Deliver a responsive and accessible interface.

Project language: Vietnamese.

All user-facing content must use natural Vietnamese.

## 2. TECHNOLOGY STACK

### Frontend
- React
- Vite
- JavaScript
- HTML5
- CSS3
- CSS animations and transitions
- Motion for React when advanced animations are necessary

### Backend
- Node.js
- Express.js
- JavaScript

### Database
- PostgreSQL
- Prisma ORM

### Authentication
- Email and password registration.
- Login and logout.
- Password hashing with bcrypt.
- Secure session or token-based authentication.
- Server-side validation.

Do not introduce additional frameworks or technologies without approval.

## 3. PROJECT STRUCTURE

Expected structure:

Student-Art-Gallery/
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── .gitignore
├── docs/
│   ├── PROJECT_PLAN.md
│   ├── ARCHITECTURE.md
│   ├── API.md
│   └── DATABASE.md
├── frontend/
└── backend/

Keep frontend and backend independent.

Do not mix frontend presentation logic with backend business logic.

## 4. WEBSITE FEATURES

### 4.1 Homepage

The homepage must follow the approved layout in this exact order:

1. Navigation bar.
2. Hero section.
3. What is art? introduction section.
4. Featured artworks section.
5. Featured themes section.
6. Footer.

#### Navigation bar
- School logo on the left.
- Gallery navigation.
- Themes navigation.
- Account dropdown on the right.
- Account dropdown contains Login and Register.

#### Hero section
- Large artistic headline on the left.
- Large artwork image on the right.
- Short introductory text.
- Clear visual hierarchy.

#### What is art?
- Section heading.
- Illustrative image.
- Vietnamese introduction about art.

#### Featured artworks
- Display exactly three featured artwork cards.
- Each card contains an artwork image and basic information.
- Maintain consistent image proportions.

#### Featured themes
- Display three featured themes.
- First row: two theme cards.
- Second row: one centered theme card.
- Each card contains an image and theme name.

#### Footer
- School information.
- Website information.
- Contact information when provided.
- Copyright information.

IMPORTANT:
The approved homepage layout must not be changed without explicit user approval.

### 4.2 Art Gallery

- A separate page.
- Display the collection of artworks.
- Provide artwork information.
- Allow users to open artwork details.

### 4.3 Themes

- A separate page.
- Display artwork themes.
- Allow users to explore artworks by theme.

### 4.4 Authentication

Only implement:
- User registration.
- User login.
- User logout.

Do not implement unnecessary account features.

## 5. DESIGN SYSTEM

### Visual direction

Editorial Museum + Contemporary Gallery + Luxury Museum.

### Color palette

- Background: #F8F6F0
- Secondary background: #E9E1D4
- Accent: #B18A69
- Primary brown: #704B36
- Text: #292723

### Design principles

- Elegant museum-inspired appearance.
- Clear typography hierarchy.
- Balanced whitespace.
- High-quality artwork presentation.
- Consistent spacing and alignment.
- Responsive layouts.
- Subtle animations.
- Smooth transitions.

### Typography

Use a refined serif typeface for headings and a readable sans-serif typeface for body text.

### Animation

- Smooth section entrance animations.
- Subtle hover interactions.
- Gentle image transitions.
- Respect reduced-motion preferences.

Avoid excessive animation, distracting effects, and unnecessary visual decorations.

## 6. IMAGE RULES

- Prioritize authentic student artwork and genuine artwork.
- Do not fabricate school artwork or claim AI-generated images are student submissions.
- Do not use unrelated stock photos as artwork.
- Do not stretch images.
- Use object-fit appropriately.
- Maintain consistent image proportions.
- Use descriptive alternative text.

If actual artwork assets have not been supplied, use clearly identified temporary placeholders.

## 7. CODING RULES

- Write clean and maintainable code.
- Use reusable React components.
- Keep components focused on one responsibility.
- Avoid duplicated code.
- Use meaningful variable and function names.
- Separate styles from component logic where appropriate.
- Avoid unnecessary dependencies.
- Do not introduce TypeScript without approval.
- Do not use Bootstrap or other UI frameworks without approval.

## 8. BACKEND RULES

- Keep backend independent from frontend.
- Validate all incoming data.
- Hash passwords before storing them.
- Never store plaintext passwords.
- Never expose secret keys or database credentials.
- Use environment variables.
- Handle errors consistently.
- Protect authentication endpoints.
- Never trust client-side validation alone.

## 9. DATABASE RULES

- Use PostgreSQL with Prisma.
- Design a minimal database schema.
- Keep user authentication data separate from other application data.
- Use migrations for schema changes.
- Never delete production data without explicit approval.

## 10. SECURITY RULES

- Never expose .env files.
- Never hardcode API keys or passwords.
- Never commit secrets to Git.
- Use secure authentication practices.
- Validate and sanitize user input.
- Apply appropriate access controls.

## 11. AI AGENT WORKFLOW

Before making changes:

1. Read this AGENTS.md file.
2. Read relevant project documentation.
3. Inspect the existing project structure.
4. Understand dependencies and existing code.
5. Explain the implementation plan before major changes.

During implementation:

- Work only within the assigned scope.
- Do not arbitrarily rewrite existing modules.
- Do not delete files without approval.
- Do not change approved designs without approval.
- Do not silently replace real functionality with mock data.
- Do not overwrite another agent's work.
- Coordinate file ownership when multiple agents work simultaneously.

After implementation:

1. Run relevant tests.
2. Check for errors.
3. Verify that existing features still work.
4. Report modified and created files.
5. Explain what was completed.
6. Report any remaining issues honestly.

## 12. GIT RULES

- Use Git to track project changes.
- Make commits at stable milestones.
- Never force-push without approval.
- Never reset or discard user changes without approval.
- Do not commit .env or sensitive files.

## 13. COMMUNICATION

- Explain technical decisions clearly.
- Use Vietnamese when communicating with the user.
- Avoid unnecessary technical complexity.
- Ask before making major architectural changes.
- Never claim a feature works without testing it.

## 14. PROJECT PRIORITIES

Priority order:

1. Correct project architecture.
2. Stable authentication.
3. Accurate approved homepage layout.
4. Functional gallery and theme pages.
5. Responsive design.
6. Visual refinement and animation.
7. Testing and deployment.

The main objective is to build a stable, polished, maintainable Ms Dung Gallery website without unnecessary complexity.