# API DOCUMENTATION — MS DUNG GALLERY

## 1. GENERAL INFORMATION

Backend framework: Express.js

API format: REST API

Data format: JSON

Development base URL:

`http://localhost:3000/api`

All API responses must use a consistent JSON structure.

### Success response

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {}
}
```

### Error response

```json
{
  "success": false,
  "message": "An error occurred",
  "errors": []
}
```

Use appropriate HTTP status codes.

---

## 2. AUTHENTICATION API

Authentication is the only user-account functionality in the initial project scope.

### 2.1 Register

Method: POST

Endpoint:

`/api/auth/register`

Purpose:

Create a new user account.

Request body:

```json
{
  "fullName": "Nguyen Van A",
  "email": "student@example.com",
  "password": "ExamplePassword123"
}
```

Validation:

- fullName is required.
- email must be valid.
- email must be unique.
- password must meet the configured security requirements.
- Password confirmation must be checked by the frontend and must match the password.

Success:

HTTP 201

Return the created user without passwordHash.

Possible errors:

- 400: Invalid input.
- 409: Email already exists.
- 500: Internal server error.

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
  "email": "student@example.com",
  "password": "ExamplePassword123"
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
  "success": true,
  "data": {
    "id": "user-id",
    "fullName": "Nguyen Van A",
    "email": "student@example.com"
  }
}
```

If the visitor is not authenticated:

HTTP 401.

---

## 3. ARTWORK API

These endpoints provide artwork data for the homepage and gallery.

### 3.1 Get Artworks

Method: GET

Endpoint:

`/api/artworks`

Purpose:

Retrieve artwork collections.

Optional query parameters:

- themeId
- limit
- page

Example:

`/api/artworks?limit=12&page=1`

Success:

HTTP 200

Example:

```json
{
  "success": true,
  "data": [
    {
      "id": "artwork-id",
      "title": "The Beauty of Nature",
      "description": "A student artwork.",
      "imageUrl": "/images/artwork-01.jpg",
      "artistName": "Student Artist",
      "themeId": "theme-id"
    }
  ]
}
```

### 3.2 Get Featured Artworks

Method: GET

Endpoint:

`/api/artworks/featured`

Purpose:

Retrieve exactly three featured artworks for the homepage.

Success:

HTTP 200

The backend must return no more than three featured artworks.

If fewer than three authentic artworks are available, return the available number rather than inventing submissions.

### 3.3 Get Artwork Details

Method: GET

Endpoint:

`/api/artworks/:id`

Purpose:

Retrieve one artwork by its ID.

Success:

HTTP 200

Possible errors:

- 404: Artwork not found.
- 500: Internal server error.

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
  "success": true,
  "data": [
    {
      "id": "theme-01",
      "name": "Nature",
      "description": "Artwork inspired by nature.",
      "coverImage": "/images/nature.jpg"
    }
  ]
}
```

### 4.2 Get Featured Themes

Method: GET

Endpoint:

`/api/themes/featured`

Purpose:

Retrieve exactly three featured themes for the homepage.

Return available themes without fabricating records.

### 4.3 Get Theme Details

Method: GET

Endpoint:

`/api/themes/:id`

Purpose:

Retrieve a theme and its associated artworks.

Success:

HTTP 200

Possible errors:

- 404: Theme not found.
- 500: Internal server error.

---

## 5. TEACHER RESOURCE API

These endpoints manage private teaching materials in the Dashboard. Every
endpoint requires an authenticated teacher session.

Supported uploads: DOC, DOCX, XLS, XLSX, PPT, PPTX, PDF, JPG, JPEG, JFIF,
PNG, WEBP, GIF, and MP4. Maximum file size: 512 MB.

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

## 6. AUTHENTICATION REQUIREMENTS

- Registration and login must validate data on the server.
- Passwords must be hashed with bcrypt.
- Use HTTP-only cookies for browser authentication.
- Use secure cookie settings in production.
- Implement appropriate CSRF protection.
- Restrict CORS to the configured frontend origin.
- Never expose password hashes.
- Never expose session secrets.
- Logout must invalidate the session.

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

All API requests must go through the centralized frontend API service.

Requirements:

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