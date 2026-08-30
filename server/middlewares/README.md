# Middlewares
Express middleware functions that run during the Request-Response cycle.

### Core Middlewares
- `requestId.js`: Injects a unique UUID into every request for tracing.
- `error.js`: Global error catcher that formats thrown Error objects into standard JSON.
- `validation.js`: Blocks requests if `express-validator` detects invalid inputs.
