# Services
The Service layer contains the core **Business Logic** of the application.

### Rules
- **No HTTP context:** Services should not know about `req` or `res`.
- Services call the **Repository Layer** to interact with the database.
- If an operation fails, Services throw a Custom Error (from `errors/`), which is caught by the global error handler.
