# Controllers
The Controller layer acts as the entry point for HTTP requests.

### Rules
- **No Business Logic:** Controllers should only parse the HTTP Request (`req.body`, `req.params`), pass it to the **Service Layer**, and return the formatted HTTP Response via `helpers/response.js`.
- **Validation:** Inputs are validated via middleware before reaching the controller.
