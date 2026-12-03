# ARCHITECTURE — MS DUNG GALLERY

## 1. OVERVIEW

Ms Dung Gallery uses a separated frontend and backend architecture.

The application consists of three main layers:

1. Frontend — User interface.
2. Backend — API and business logic.
3. Database — Persistent data storage.

Communication between frontend and backend happens through HTTP APIs using JSON.

---

## 2. SYSTEM ARCHITECTURE

```text
                    USER
                      |
                      v
             REACT + VITE
                FRONTEND
                      |
                      |
                HTTP / JSON
                      |
                      v
              EXPRESS SERVER
                BACKEND
                      |
              ----------------
              |              |
              v              v
        AUTHENTICATION    ARTWORK DATA
              |              |
              --------+-----
                      |
                      v
                 PRISMA ORM
                      |
                      v
                 POSTGRESQL
```

---

## 3. FRONTEND ARCHITECTURE

Technology:

- React.
- Vite.
- JavaScript.
- CSS3.
- React Router.

Responsibilities:

- Render website pages.
- Display artwork collections.
- Display themes.
- Handle navigation.
- Handle authentication forms.
- Communicate with backend APIs.
- Display loading and error states.

### Suggested structure

```text
frontend/
├── public/
│   ├── images/
│   └── favicon.ico
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── ArtworkCard/
│   │   └── ThemeCard/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Gallery/
│   │   ├── ArtworkDetail/
│   │   └── Themes/
│   │
│   ├── features/
│   │   └── auth/
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
└── package.json
```

The structure is a proposed starting point and may be refined when implementation begins.

### Frontend rules

- Keep components reusable.
- Keep page-specific logic inside appropriate page modules.
- Centralize API communication.
- Avoid duplicated CSS.
- Use semantic HTML.
- Keep responsive behavior consistent.
- Do not place backend secrets in frontend code.

---

## 4. BACKEND ARCHITECTURE

Technology:

- Node.js.
- Express.js.
- JavaScript.
- Prisma ORM.

Responsibilities:

- Authentication.
- Request validation.
- Business logic.
- Database communication.
- Error handling.

### Suggested structure

```text
backend/
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   │
│   ├── controllers/
│   │   └── auth.controller.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── artwork.routes.js
│   │   └── theme.routes.js
│   │
│   ├── services/
│   │   └── auth.service.js
│   │
│   ├── utils/
│   │
│   ├── app.js
│   └── server.js
│
├── .env.example
├── package.json
└── .gitignore
```

### Backend rules

- Keep routes, controllers, and services separate.
- Validate all incoming requests.
- Handle errors consistently.
- Use environment variables.
- Never expose database credentials.
- Never store plaintext passwords.

---

## 5. DATABASE ARCHITECTURE

Database: PostgreSQL.

ORM: Prisma.

Initial entities:

### User

Stores account information.

Fields:

- id
- fullName
- email
- passwordHash
- createdAt
- updatedAt

### Artwork

Stores artwork information.

Fields:

- id
- title
- description
- imageUrl
- artistName
- themeId
- createdAt

### Theme

Stores artwork theme information.

Fields:

- id
- name
- description
- coverImage
- createdAt

### Relationships

- A theme can contain multiple artworks.
- An artwork belongs to one theme.
- User authentication data is stored independently.

The initial database must remain simple.

Do not add unnecessary entities or relationships without approval.

---

## 6. API COMMUNICATION

Base URL:

Development:

`http://localhost:3000/api`

Production:

Use the configured production API URL.

Communication format:

- Request: JSON.
- Response: JSON.
- Content-Type: application/json.

Frontend must communicate with the backend through the centralized API service.

Do not hardcode API URLs throughout multiple components.

---

## 7. AUTHENTICATION ARCHITECTURE

Authentication is handled entirely by the backend.

Registration flow:

1. User submits registration form.
2. Frontend sends registration request.
3. Backend validates the input.
4. Backend checks whether the email already exists.
5. Backend hashes the password.
6. Backend stores the account.
7. Backend returns an appropriate response.

Login flow:

1. User submits login credentials.
2. Backend validates the request.
3. Backend retrieves the account.
4. Backend verifies the password.
5. Backend creates an authenticated session.
6. Frontend updates the authentication state.

Logout flow:

1. User requests logout.
2. Backend invalidates the session.
3. Frontend updates the authentication state.

Prefer secure HTTP-only cookies for browser-based session authentication.

Use appropriate CSRF protection when required.

---

## 8. ENVIRONMENT CONFIGURATION

Use environment variables for:

- PORT
- DATABASE_URL
- SESSION_SECRET
- FRONTEND_URL
- NODE_ENV

Rules:

- Keep real credentials inside local .env files.
- Provide .env.example with placeholder values.
- Never commit .env files.
- Never expose server secrets to frontend code.

---

## 9. DEVELOPMENT ENVIRONMENT

Suggested development ports:

Frontend:

`http://localhost:5173`

Backend:

`http://localhost:3000`

Database:

PostgreSQL default port:

`5432`

The frontend and backend run independently during development.

---

## 10. ERROR HANDLING

Frontend:

- Display understandable error messages.
- Provide loading states.
- Handle failed API requests.
- Avoid blank pages when requests fail.

Backend:

- Validate incoming requests.
- Return appropriate HTTP status codes.
- Use consistent JSON error responses.
- Avoid exposing internal stack traces in production.

---

## 11. SECURITY PRINCIPLES

- Hash passwords with bcrypt.
- Validate and sanitize user input.
- Use secure cookies.
- Restrict CORS to trusted origins.
- Protect authenticated endpoints.
- Never expose credentials.
- Avoid logging passwords or sensitive tokens.

---

## 12. ARCHITECTURE RESTRICTIONS

- Do not merge frontend and backend into one application.
- Do not connect directly to PostgreSQL from the frontend.
- Do not place business logic inside React components.
- Do not duplicate API communication logic.
- Do not add unnecessary services.
- Do not introduce microservices.
- Do not change the approved technology stack without permission.

---

## 13. ARCHITECTURE PRIORITIES

Priority order:

1. Simplicity.
2. Clear separation of responsibilities.
3. Security.
4. Maintainability.
5. Scalability when genuinely needed.

The goal is a reliable and understandable architecture suitable for a student art exhibition website.