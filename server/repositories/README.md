# Repositories
The Repository layer abstracts the Database interactions away from the business logic.

### Rules
- **Pure CRUD:** Only database operations happen here (e.g., `findUserById`, `createJob`).
- **No Business Logic:** Repositories do not validate passwords or check business constraints.
- **Future-Proofing:** If we migrate from MongoDB to PostgreSQL, only this layer needs to change.
