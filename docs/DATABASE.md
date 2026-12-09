# DATABASE DESIGN — HUỲNH TẤN PHÁT GALLERY

## 1. GENERAL INFORMATION

Database: Supabase PostgreSQL.

The active backend accesses application tables with the Supabase JavaScript
client. PostgreSQL sessions use `pg` and `connect-pg-simple`. The active
backend does not use Prisma.

The current API expects these tables:

1. User
2. Artwork
3. Theme

The database must remain simple and match the approved project scope.

---

## 2. USER TABLE

Purpose:

Store registered user accounts.

Columns read by the active login route: `id`, `name`, `email`,
`password_hash`, and `role`. The route expects teacher accounts to have
`role = 'teacher'`.

Requirements:

- Email must be unique.
- Passwords must be hashed using bcrypt.
- Never store plaintext passwords.
- Never return passwordHash to the frontend.
- Do not store unnecessary personal information.

---

## 3. THEME TABLE

Purpose:

Store the themes used to organize artwork.

Columns used by the active APIs: `id`, `name`, and `subtitle`. Theme IDs are
strings; the current UI uses `fashion`, `bookcover`, `stilllife`, and `free`.

These are the IDs used by the current public theme set.

---

## 4. ARTWORK TABLE

Purpose:

Store artwork information displayed in the gallery.

Columns used by the active APIs: `id`, `title`, `author`, `theme_id`, `image`,
`created_at`, and `updated_at`. The image column stores a path in the public
`artworks` Storage bucket; responses derive the public image URL.

Requirements:

- Each artwork belongs to one theme.
- One theme can contain multiple artworks.
- The gallery API currently returns all matching records; it has no pagination.
- Artwork information must not be fabricated or presented as authentic student submissions.
- Placeholder images and sample data must be clearly identified.

---

## 5. DATABASE RELATIONSHIPS

### Theme and Artwork

Relationship: One-to-Many (1:N)

- One Theme can contain multiple Artworks.
- Each Artwork belongs to one Theme.
- Artwork.themeId references Theme.id.

### User

The User table is independent in the initial version.

There is no requirement to connect user accounts with artwork submissions.

---

## 6. DATA MANAGEMENT SCOPE

Current application behavior includes:

- Teacher login and logout; public registration is disabled.
- Public reading of artworks and themes.
- Teacher-only creation, update, and deletion of artworks and themes.
- Teacher-only resource-library operations.

Teacher-resource metadata is stored in the Supabase `resources` table. The
active API uses `id`, `title`, `original_name`, `relative_path`, `mime_type`,
`size_bytes`, `school_class`, `storage_path`, and `created_at`. Files are
stored in the Supabase Storage bucket named `resources`; the API creates
short-lived signed URLs after checking the teacher session. The actual
production bucket privacy policy has not been verified.

Do not add unrelated account, comments, ratings, payment, or point-system
features without approval.

---

## 7. SUPABASE AND SESSION STORAGE

The active implementation:

- Uses the Supabase client for application table and Storage operations.
- Uses a PostgreSQL connection pool for the `user_sessions` session store.
- Uses the already-existing `public.user_sessions` table. Automatic table
  creation is disabled in the active server.

The exact live Supabase schema, constraints, row-level security policies,
bucket privacy settings, and production record counts have not been verified
by the source repository alone. A read-only check on 2026-12-08 confirmed the
table and current record counts; the live findings are reported in the
deployment handoff. Do not run migration or seed scripts against production
without explicit approval.

---

## 8. DATABASE SECURITY

- Store passwords as bcrypt hashes.
- Use environment variables for database credentials.
- Never commit .env files.
- Validate data before database operations.
- Keep server credentials in backend environment variables only.
- Do not expose sensitive database fields through API responses.

---

## 9. DATABASE IMPLEMENTATION ORDER

1. Configure `DATABASE_URL`, `PGSSL_CA`, `SUPABASE_URL`, and
   `SUPABASE_SECRET_KEY`. Production PostgreSQL connections require the
   Supabase CA certificate for TLS verification.
2. Verify the existing database schema and Storage bucket policies without
   changing production data.
3. Check backend API connectivity and session persistence.

---

## 10. IMPORTANT RULE

The database must follow the approved project scope.

Do not add tables, relationships, or features without discussing them first.

Keep the structure understandable, maintainable, and suitable for a school project.