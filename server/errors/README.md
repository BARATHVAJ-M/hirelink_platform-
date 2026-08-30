# Custom Error Classes
These classes inherit from the native Node.js `Error` class to standardise how we fail.

### Usage
Instead of `throw new Error("User not found")`, we use `throw new NotFound("User not found")`.
The global error handler will catch this and automatically map it to HTTP Status `404`, keeping the Service layer decoupled from HTTP logic.
