# MS DUNG GALLERY

**Bảo tàng Nghệ thuật học đường**

Ms Dung Gallery là một website triển lãm nghệ thuật trực tuyến dành cho các tác phẩm sáng tạo của học sinh.

Dự án hướng đến việc xây dựng một không gian trưng bày nghệ thuật hiện đại, tinh tế và dễ sử dụng.

---

## 1. PROJECT OVERVIEW

Website cung cấp các chức năng chính:

- Trang chủ giới thiệu triển lãm.
- Phòng tranh trưng bày tác phẩm.
- Trang chủ đề phân loại tác phẩm.
- Trang xem chi tiết từng tác phẩm.
- Đăng ký tài khoản.
- Đăng nhập và đăng xuất.

Mục tiêu là tạo ra trải nghiệm tham quan một phòng triển lãm nghệ thuật trực tuyến.

---

## 2. TECHNOLOGY STACK

### Frontend
- React
- Vite
- JavaScript
- HTML5
- CSS3
- React Router

### Backend
- Node.js
- Express.js
- JavaScript

### Database
- PostgreSQL
- Prisma ORM

### Authentication
- bcrypt
- HTTP-only session cookies

### Development Tools
- Git
- GitHub
- Visual Studio Code

---

## 3. PROJECT STRUCTURE

```text
projectlonnhat/
│
├── frontend/
│
├── backend/
│
├── docs/
│   ├── PROJECT_PLAN.md
│   ├── ARCHITECTURE.md
│   ├── API.md
│   └── DATABASE.md
│
├── AGENTS.md
├── CLAUDE.md
├── README.md
└── .gitignore
```

---

## 4. REQUIREMENTS

Install the following software before running the project:

- Node.js
- npm
- PostgreSQL
- Git

Check Node.js and npm:

```bash
node -v
npm -v
```

---

## 5. INSTALLATION

### Step 1: Clone the project

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd projectlonnhat
```

### Step 2: Install frontend dependencies

```bash
cd frontend
npm install
```

### Step 3: Install backend dependencies

```bash
cd ../backend
npm install
```

### Step 4: Configure environment variables

Create a `.env` file inside the backend directory.

Configure the required variables according to `.env.example`.

Never publish real credentials or secrets.

### Step 5: Configure the database

Create a PostgreSQL database.

Run Prisma migrations and seed data after the backend has been configured.

---

## 6. RUN THE PROJECT

Open two terminals.

### Terminal 1 — Backend

```bash
cd backend
npm run dev
```

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev
```

Open the frontend development URL shown by Vite in the terminal.

---

## 7. PROJECT DOCUMENTATION

Read these documents before making changes:

- `AGENTS.md`: General instructions for all AI agents.
- `CLAUDE.md`: Instructions for Claude Code.
- `docs/PROJECT_PLAN.md`: Project requirements and scope.
- `docs/ARCHITECTURE.md`: System architecture.
- `docs/API.md`: API specifications.
- `docs/DATABASE.md`: Database design.

---

## 8. DEVELOPMENT PRINCIPLES

- Follow the approved project layout.
- Keep frontend and backend responsibilities separate.
- Use reusable components.
- Keep code understandable and maintainable.
- Avoid unnecessary dependencies.
- Test changes before integration.
- Do not overwrite another agent's work.
- Do not introduce unapproved features.

---

## 9. PROJECT STATUS

Current phase: Project planning and documentation.

Implementation status will be updated as development progresses.

---

## 10. PROJECT GOAL

Create a polished, responsive, and accessible online art gallery that presents student creativity through a refined digital exhibition experience.