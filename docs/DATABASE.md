# DATABASE DESIGN — MS DUNG GALLERY

## 1. GENERAL INFORMATION

Database: PostgreSQL

ORM: Prisma

The initial database contains three main entities:

1. User
2. Artwork
3. Theme

The database must remain simple and match the approved project scope.

---

## 2. USER TABLE

Purpose:

Store registered user accounts.

Fields:

| Field | Type | Rules |
|---|---|---|
| id | UUID | Primary key |
| fullName | VARCHAR(100) | Required |
| email | VARCHAR(255) | Required, unique |
| passwordHash | VARCHAR(255) | Required |
| createdAt | TIMESTAMP | Automatically generated |
| updatedAt | TIMESTAMP | Automatically updated |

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

Fields:

| Field | Type | Rules |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR(100) | Required |
| slug | VARCHAR(120) | Required, unique |
| description | TEXT | Optional |
| coverImage | VARCHAR(500) | Optional |
| isFeatured | BOOLEAN | Default false |
| createdAt | TIMESTAMP | Automatically generated |
| updatedAt | TIMESTAMP | Automatically updated |

Initial theme suggestions:

- Nature
- Culture
- Creativity

These are initial suggestions and can be changed with project approval.

---

## 4. ARTWORK TABLE

Purpose:

Store artwork information displayed in the gallery.

Fields:

| Field | Type | Rules |
|---|---|---|
| id | UUID | Primary key |
| title | VARCHAR(200) | Required |
| description | TEXT | Optional |
| imageUrl | VARCHAR(500) | Required |
| artistName | VARCHAR(100) | Optional |
| themeId | UUID | Foreign key |
| isFeatured | BOOLEAN | Default false |
| createdAt | TIMESTAMP | Automatically generated |
| updatedAt | TIMESTAMP | Automatically updated |

Requirements:

- Each artwork belongs to one theme.
- One theme can contain multiple artworks.
- Featured artworks are selected using isFeatured.
- The homepage displays a maximum of three featured artworks.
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

The initial project only requires:

- User registration.
- User login.
- User logout.
- Reading artwork information.
- Reading theme information.

The approved Dashboard feature also stores teacher-resource metadata in the
existing SQLite database. Resource files remain on disk under
`backend/uploads/resources/`; metadata records retain the original filename,
relative path, MIME type, byte size, optional class, and creation time.
Resource endpoints are teacher-only. This addition does not reset or replace
`gallery.db`.

Do not implement:

- Admin features beyond the approved teacher resource library.
- Artwork upload management.
- Artwork editing.
- Artwork deletion.
- User roles and permissions.
- Comments or ratings.
- Payment or point systems.

Artwork and theme records can be inserted through database seed data.

The initial public API only needs read access to artwork and theme records.

---

## 7. PRISMA REQUIREMENTS

Use Prisma ORM to:

- Define database models.
- Create migrations.
- Connect to PostgreSQL.
- Query database records.
- Seed initial theme and artwork data.

Keep Prisma schema consistent with the database structure described above.

Do not create unnecessary models.

---

## 8. DATABASE SECURITY

- Store passwords as bcrypt hashes.
- Use environment variables for database credentials.
- Never commit .env files.
- Validate data before database operations.
- Use Prisma safely to avoid unsafe raw SQL queries.
- Do not expose sensitive database fields through API responses.

---

## 9. DATABASE IMPLEMENTATION ORDER

1. Configure PostgreSQL connection.
2. Initialize Prisma.
3. Create User model.
4. Create Theme model.
5. Create Artwork model.
6. Create database migration.
7. Create initial seed data.
8. Test database queries.
9. Connect the backend APIs.

---

## 10. IMPORTANT RULE

The database must follow the approved project scope.

Do not add tables, relationships, or features without discussing them first.

Keep the structure understandable, maintainable, and suitable for a school project.