# API DOCUMENTATION — HUỲNH TẤN PHÁT GALLERY

## 1. GENERAL INFORMATION

Backend framework: Express.js

API format: REST API

Data format: JSON

Development base URL:

`http://localhost:5000/api`

Responses vary by endpoint and commonly use `{ user }`, `{ artworks }`,
`{ themes }`, `{ resources }`, or `{ message }`. Errors commonly use
`{ message }`.

Health check: `GET /api/health` (returns HTTP 200 when PostgreSQL is reachable,
otherwise HTTP 503).

---

## 2. AUTHENTICATION API

Authentication is for teacher accounts. Public registration is disabled.

### 2.1 Register

Method: POST

Endpoint:

`/api/auth/register`

Public registration is disabled in the current backend.

The endpoint returns HTTP 403. Teacher accounts must be provisioned through
the approved administrative process; do not enable public registration
without explicit approval.

---

### 2.2 Login

Method: POST

Endpoint:

`/api/auth/login`

Purpose:

Authenticate an existing user.

Request body:

```json
{
  "email": "teacher@example.com",
  "password": "••••••••",
  "rememberMe": false
}
```

Validation:

- Email is required.
- Password is required.
- Verify credentials securely.

Success:

HTTP 200

Create a secure authenticated session using an HTTP-only cookie.

Never return passwordHash or session secrets.

Possible errors:

- 400: Invalid input.
- 401: Invalid credentials.
- 500: Internal server error.

---

### 2.3 Logout

Method: POST

Endpoint:

`/api/auth/logout`

Purpose:

End the current authenticated session.

Requirements:

- Invalidate the server-side session.
- Clear the authentication cookie.
- Return an appropriate success response.

Success:

HTTP 200

---

### 2.4 Current User

Method: GET

Endpoint:

`/api/auth/me`

Purpose:

Check whether the current visitor has an authenticated session.

Authentication required: Yes.

Success:

HTTP 200

Example:

```json
{
  "user": {
    "id": "teacher-id",
    "name": "Teacher",
    "email": "teacher@example.com",
    "role": "teacher"
  }
}
```

If the visitor is not authenticated:

HTTP 401.

---

## 3. ARTWORK API

These endpoints provide artwork data and teacher-only artwork management.

### 3.1 Get Artworks

Method: GET

Endpoint:

`/api/artworks`

Purpose:

Retrieve artwork collections.

Optional query parameters:

- `themeId`
- `search`

Example:

`/api/artworks?themeId=fashion&search=hoa`

Success response: HTTP 200 with an `artworks` array.

### 3.2 Get Artwork Details

Method: GET

Endpoint:

`/api/artworks/:id`

Purpose:

Retrieve one artwork by its ID.

Success: HTTP 200 with an `artwork` object. Artwork IDs are numeric.

Possible errors:

- 400: Invalid artwork ID.
- 404: Artwork not found.

### 3.3 Create, update, and delete artwork

Methods: POST, PUT, DELETE

Endpoints: `/api/artworks` and `/api/artworks/:id`

Teacher session required. Create and update requests use multipart form data;
the image field is `image`. Accepted formats are JPEG, PNG, WEBP, and GIF,
with an 8 MB maximum image size. Text fields are `title`, `author`, and
`themeId`.

---

## 4. THEME API

### 4.1 Get All Themes

Method: GET

Endpoint:

`/api/themes`

Purpose:

Retrieve all available artwork themes.

Success:

HTTP 200

Example:

```json
{
  "themes": [
    {
      "id": "fashion",
      "name": "Thiết kế thời trang",
      "subtitle": "Fashion design",
      "artworkCount": 0
    }
  ]
}
```

### 4.2 Create, update, and delete themes

Methods: POST, PUT, DELETE

Endpoints: `/api/themes` and `/api/themes/:id`

Teacher session required. Create/update bodies contain `name` and `subtitle`.
The backend derives the theme ID when creating a theme. A theme with artworks
cannot be deleted.

---

## 5. TEACHER RESOURCE API

These endpoints manage private teaching materials in the Dashboard. Every
endpoint requires an authenticated teacher session.

Supported uploads: DOC, DOCX, XLS, XLSX, PPT, PPTX, PDF, JPG, JPEG, JFIF,
PNG, WEBP, GIF, and MP4. Maximum file size: 50 MB.

### 5.1 List Resources

Method: GET

Endpoint: `/api/resources`

Success response: HTTP 200 with a `resources` array. Each entry includes its
title, original filename, relative folder path, extension, MIME type, size in
bytes, class, preview URL, and download URL.

### 5.2 Add a Resource

Method: POST

Endpoint: `/api/resources`

Content type: `multipart/form-data`

Fields: `title` (required, up to 150 characters), `schoolClass` (optional:
6–9), and `file` (required).

Success: HTTP 201 with the created resource.

### 5.3 Preview or Download a Resource

Method: GET

Endpoint: `/api/resources/:id/file`

PDF and image files are served inline for preview. Add `?download=1` to
download the original file. Other supported formats are served as downloads.

### 5.4 Delete a Resource

Method: DELETE

Endpoint: `/api/resources/:id`

Success: HTTP 200. The resource file and its metadata are removed.

---

## 6. AUTHENTICATION AND SECURITY NOTES

- Login validates data on the server; registration currently returns HTTP 403.
- Passwords must be hashed with bcrypt.
- Use HTTP-only cookies for browser authentication.
- Use secure cookie settings in production.
- Restrict CORS to the configured frontend origin.
- Never expose password hashes.
- Never expose session secrets.
- Logout must invalidate the session.
- CSRF protections beyond SameSite cookie settings have not been verified.

Public artwork and theme endpoints do not require authentication.

---

## 7. API ERROR HANDLING

Use consistent HTTP status codes.

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Resource conflict |
| 500 | Internal server error |

Do not expose internal stack traces or database errors to public clients in production.

---

## 8. FRONTEND INTEGRATION

The frontend currently configures the API origin through `VITE_API_URL` in
the Navbar, Login, and Register flows. Local development falls back to
`http://localhost:5000`; do not assume there is a shared API service.

- Use the configured API base URL.
- Include credentials when using cookie authentication.
- Handle loading states.
- Handle failed requests.
- Display understandable Vietnamese messages.
- Avoid duplicated request logic.

---

## 9. API RESTRICTIONS

Do not create additional endpoints for:

- Artwork uploads.
- Artwork editing.
- Artwork deletion.
- Comments.
- Likes.
- Ratings.
- Payments.
- Admin dashboards beyond the approved teacher resource library.
- User profile management.

These features are outside the initial project scope.

Do not add new API endpoints without approval. The teacher resource endpoints
above were added with explicit project approval.

---

## 10. API IMPLEMENTATION PRIORITY

1. Authentication endpoints.
2. Artwork listing.
3. Featured artworks.
4. Artwork details.
5. Theme listing.
6. Featured themes.
7. Theme details.

All implemented endpoints must be tested before integration.