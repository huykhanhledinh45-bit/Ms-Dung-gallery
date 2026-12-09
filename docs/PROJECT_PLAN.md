# PROJECT PLAN — HUỲNH TẤN PHÁT GALLERY

> This document records the original project scope. The current implementation
> has since evolved: it uses Supabase PostgreSQL/Storage, teacher-only login,
> and a Dashboard. For the live behavior and deployment configuration, refer
> to the code and the current README rather than treating initial-phase items
> below as completed implementation details.

## 1. PROJECT INFORMATION

Project name: Huỳnh Tấn Phát Gallery

Project type: Student Art Exhibition Website

Project language: Vietnamese

Project direction: Modern Art Museum / Student Exhibition

Main objective:

Build a professional, elegant, and modern online art gallery where visitors can explore student artworks and discover different artistic themes.

The website should provide a visually rich experience while keeping the architecture simple and maintainable.

---

## 2. PROJECT SCOPE

The project consists of three main frontend pages and a minimal authentication backend.

### Main pages

1. Homepage
2. Art Gallery
3. Themes

### Authentication

1. Teacher login
2. Logout

Public registration is disabled in the current backend.

Do not add unnecessary features outside this scope without user approval.

---

## 3. HOMEPAGE

The homepage must follow the approved layout.

### Section 1: Navigation Bar

Components:

- School logo on the left.
- Art Gallery navigation.
- Themes navigation.
- Account dropdown on the right.

Account dropdown:

- Login.
- Register.

Requirements:

- Sticky navigation.
- Responsive layout.
- Smooth dropdown interaction.
- Consistent visual design.

### Section 2: Hero

Layout:

- Large artistic headline on the left.
- Large artwork image on the right.
- Short introductory text.

Design:

- Editorial-style composition.
- Large typography.
- Balanced spacing.
- Smooth image transitions.

### Section 3: What Is Art?

Components:

- Section heading.
- Illustrative artwork image.
- Vietnamese introductory content.

Purpose:

Introduce the meaning and importance of art.

### Section 4: Featured Artworks

Display exactly three featured artworks.

Each artwork card should support:

- Artwork image.
- Artwork title.
- Artist name when available.
- Short description when available.
- Link to artwork details.

Use a consistent card design.

### Section 5: Featured Themes

Display exactly three featured themes.

Approved layout:

- Two theme cards in the first row.
- One centered theme card in the second row.

Each theme card should contain:

- Theme image.
- Theme name.
- Short description when available.
- Link to the corresponding theme page.

### Section 6: Footer

Include:

- School information.
- Website introduction.
- Contact information when supplied.
- Copyright information.

---

## 4. ART GALLERY PAGE

Create a separate Art Gallery page.

Main objectives:

- Display student artworks.
- Provide a clear gallery layout.
- Allow visitors to explore artwork collections.
- Allow visitors to open individual artwork details.

Artwork information:

- Title.
- Image.
- Artist.
- Description.
- Theme when available.

Design requirements:

- Art museum-inspired layout.
- Consistent image ratios.
- Responsive artwork grid.
- Smooth hover effects.
- Clear navigation.

Do not invent actual student names or claim placeholder images are authentic student submissions.

---

## 5. THEMES PAGE

Create a separate Themes page.

Main objectives:

- Display available art themes.
- Help visitors discover artworks by category.
- Provide a clear visual identity for each theme.

Each theme should support:

- Theme name.
- Cover image.
- Description.
- Associated artworks.

The initial themes may include:

- Nature.
- Culture.
- Creativity.

These are suggested starting themes and may be adjusted with user approval.

---

## 6. AUTHENTICATION SYSTEM

Backend scope is intentionally limited.

### Registration

Required fields:

- Full name.
- Email.
- Password.
- Confirm password.

Requirements:

- Validate input.
- Check email uniqueness.
- Hash passwords.
- Store user information securely.
- Return appropriate error messages.

### Login

Required fields:

- Email.
- Password.

Requirements:

- Verify user credentials.
- Use secure authentication.
- Return appropriate responses.
- Handle invalid credentials.

### Logout

Requirements:

- End the authenticated session.
- Clear authentication credentials appropriately.

Security requirements:

- Never store plaintext passwords.
- Never expose password hashes through public APIs.
- Never expose secret environment variables.

Do not implement unnecessary account management features.

---

## 7. TECHNOLOGY STACK

### Frontend

- React.
- Vite.
- JavaScript.
- HTML5.
- CSS3.
- Motion for React when needed.

### Backend

- Node.js.
- Express.js.
- JavaScript.

### Database

- PostgreSQL.
- Supabase PostgreSQL and Storage.

### Authentication

- bcrypt for password hashing.
- Secure session or token-based authentication.

Do not introduce additional frameworks without approval.

---

## 8. DESIGN DIRECTION

Visual identity:

Editorial Museum + Contemporary Gallery + Luxury Museum.

Color palette:

- Background: #F8F6F0
- Secondary: #E9E1D4
- Accent: #B18A69
- Primary brown: #704B36
- Text: #292723

Design goals:

- Elegant.
- Modern.
- Artistic.
- Professional.
- Visually rich.
- Easy to navigate.

Typography:

- Serif headings.
- Sans-serif body text.

Animation:

- Smooth scrolling.
- Subtle entrance animations.
- Artwork hover interactions.
- Gentle transitions.
- Reduced-motion support.

Avoid excessive animations and unnecessary visual effects.

---

## 9. RESPONSIVE REQUIREMENTS

Support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Requirements:

- No horizontal overflow.
- Responsive navigation.
- Adaptable artwork grids.
- Readable typography.
- Consistent spacing.
- Touch-friendly controls.

---

## 10. DEVELOPMENT PHASES

### Phase 1 — Project Foundation

- Initialize project.
- Configure Git.
- Prepare documentation.
- Configure frontend and backend environments.

### Phase 2 — Backend

- Configure Express.
- Connect to Supabase PostgreSQL and Storage.
- Configure PostgreSQL-backed session storage.
- Provision teacher accounts through the approved administrative process.
- Implement login.
- Implement logout.
- Test authentication APIs.

### Phase 3 — Frontend Foundation

- Initialize React and Vite.
- Establish design system.
- Create reusable components.
- Configure routing.
- Configure API communication.

### Phase 4 — Homepage

Implement all six approved homepage sections.

### Phase 5 — Gallery

- Build artwork listing.
- Build artwork details.
- Connect artwork data.

### Phase 6 — Themes

- Build theme listing.
- Build theme details.
- Connect themes with artworks.

### Phase 7 — Integration

- Connect frontend and backend.
- Integrate authentication.
- Handle loading and error states.

### Phase 8 — Quality Assurance

- Test all pages.
- Test authentication.
- Test API endpoints.
- Test responsive layouts.
- Fix errors.
- Optimize performance.

### Phase 9 — Deployment

- Prepare production configuration.
- Configure hosting.
- Configure database.
- Deploy frontend and backend.
- Verify the deployed website.

---

## 11. PROJECT RESTRICTIONS

- Do not change the approved homepage layout without approval.
- Do not add unnecessary features.
- Do not build an administration dashboard.
- Do not implement comments or rating systems.
- Do not add payment functionality.
- Do not replace real functionality with mock implementations.
- Do not use fabricated student artwork as authentic content.
- Do not rewrite working modules without a clear reason.

---

## 12. COMPLETION CRITERIA

The project is considered complete when:

- All three main pages work correctly.
- The homepage follows the approved design.
- Artwork collections display correctly.
- Theme navigation works.
- Registration works.
- Login works.
- Logout works.
- Authentication is secure.
- Frontend and backend communicate correctly.
- Responsive layouts work.
- No critical errors remain.
- Deployment is successful.

---

## 13. FINAL PRIORITY

Prioritize:

1. Correct architecture.
2. Stable backend authentication.
3. Accurate homepage layout.
4. Complete gallery experience.
5. Functional theme navigation.
6. Responsive design.
7. Visual refinement.
8. Testing and deployment.

The goal is a polished student art exhibition website, not an unnecessarily complicated platform.