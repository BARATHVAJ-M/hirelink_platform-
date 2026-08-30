# API Routes
Routes define the entry endpoints of the REST API.

### Rules
- **Versioning**: All routes are mounted under `/api/v1/`.
- **Naming Conventions**: Use plural nouns (e.g., `/users`, `/jobs`). Never use verbs in paths (e.g., avoid `/createJob`).
- Routes simply map an Endpoint ➔ Middleware ➔ Controller.
