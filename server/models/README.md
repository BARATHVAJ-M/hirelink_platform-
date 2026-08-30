# Models
This directory contains the Mongoose ODM Definitions representing our MongoDB Collections.

### Enterprise Features
- **UUIDs**: Entities map `_id` to UUID strings.
- **Audit Fields**: Every schema tracks `createdAt`, `updatedAt`, `createdBy`.
- **Soft Deletes**: Implementing `isDeleted` to preserve data integrity and history.
