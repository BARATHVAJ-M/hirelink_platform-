# Data Transfer Objects (DTOs)
DTOs define the exact shape of data that enters or leaves the application.

### Why DTOs?
- They separate the Database Model from the API Response, ensuring we don't accidentally leak sensitive fields (like passwords or internal IDs).
- They provide a strict contract for Controllers and Services.
