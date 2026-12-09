# HUỲNH TẤN PHÁT GALLERY

**Bảo tàng Nghệ thuật học đường**

Huỳnh Tấn Phát Gallery là một website triển lãm nghệ thuật trực tuyến dành cho các tác phẩm sáng tạo của học sinh.

Dự án hướng đến việc xây dựng một không gian trưng bày nghệ thuật hiện đại, tinh tế và dễ sử dụng.

---

## 1. PROJECT OVERVIEW

Website cung cấp các chức năng chính:

- Trang chủ giới thiệu triển lãm.
- Phòng tranh trưng bày tác phẩm.
- Trang chủ đề phân loại tác phẩm.
- Đăng nhập/đăng xuất dành cho giáo viên.
- Dashboard quản lý tác phẩm, chủ đề và học liệu giáo viên.
- Học liệu được lưu trong Supabase Storage và được backend truy cập bằng URL
  có chữ ký; chính sách privacy của bucket production chưa được xác minh.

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
- Supabase PostgreSQL
- Supabase Storage

### Authentication
- bcrypt
- HTTP-only session cookies lưu trong PostgreSQL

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
- Supabase project credentials (PostgreSQL and Storage)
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

Configure the required variables according to `backend/.env.example`.

Never publish real credentials or secrets.

### Step 5: Configure Supabase

Use the existing Supabase project and its configured PostgreSQL database and
Storage buckets. Do not run migrations, seed scripts, or data-transfer scripts
against the production project without explicit approval.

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

The frontend reads `VITE_API_URL` at build time. If it is unset, local
development uses `http://localhost:5000`.

---

## 7. PRODUCTION DEPLOYMENT

The root `render.yaml` prepares two separate Render services:

- Backend: Node web service rooted at `backend`, with health check
  `/api/health`.
- Frontend: Vite static site rooted at `frontend`, with a rewrite for
  React Router routes.

Set `VITE_API_URL` to the deployed backend URL when configuring the Render
static site. Set `CLIENT_URL` to the exact public frontend origin(s) in the
backend service; multiple origins can be comma-separated. Configure
`DATABASE_URL`, `SUPABASE_URL`, and `SUPABASE_SECRET_KEY` only in the backend
environment. Set `PGSSL_CA` there to the PostgreSQL CA certificate downloaded
from the Supabase Database Settings; production refuses to connect without
certificate verification. Never put server credentials in frontend variables.

The custom domain has not been registered or connected yet. Do not enter DNS
records until Render displays the current required values for the deployed
services. Adding `render.yaml` does not create or deploy services by itself.
The backend service is explicitly set to Render's `free` plan, and the
blueprint does not create a Render database. Check current Render and Supabase
usage limits before deploying; bandwidth, overages, or a changed plan can
still incur charges.

---

## 8. PROJECT DOCUMENTATION

Read these documents before making changes:

- `AGENTS.md`: General instructions for all AI agents.
- `CLAUDE.md`: Instructions for Claude Code.
- `docs/PROJECT_PLAN.md`: Project requirements and scope.
- `docs/ARCHITECTURE.md`: System architecture.
- `docs/API.md`: API specifications.
- `docs/DATABASE.md`: Database design.

---

## 9. DEVELOPMENT PRINCIPLES

- Follow the approved project layout.
- Keep frontend and backend responsibilities separate.
- Use reusable components.
- Keep code understandable and maintainable.
- Avoid unnecessary dependencies.
- Test changes before integration.
- Do not overwrite another agent's work.
- Do not introduce unapproved features.

---

## 10. PROJECT STATUS

The application has working frontend and backend code. Production deployment
is prepared but has not been performed or verified against public URLs.

## 11. PROJECT GOAL

Create a polished, responsive, and accessible online art gallery that presents student creativity through a refined digital exhibition experience.