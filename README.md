# HireLink - Enterprise Platform 🚀

HireLink is a massively scalable, dual-sided marketplace platform designed specifically for the unorganized blue-collar workforce. It connects job posters (employers) with verified job seekers (workers) using geospatial location tracking, strict validation rules, and enterprise-grade architecture.

---

## 🌟 The Problem We Solve
The blue-collar sector struggles with transparency, matching, and trust. 
HireLink eliminates the middle-man. 
If a local contractor needs 5 plumbers within a 10km radius tomorrow morning, HireLink matches them instantly via MongoDB's `$nearSphere` geospatial queries. 

---

## 🏗️ Technical Architecture (10/10 Enterprise Ready)

The system is split into a robust **Node.js REST API** and a **Flutter Mobile App**. Both are built using rigid, maintainable patterns designed to scale easily into Microservices.

### Backend Structure: Node.js, Express & MongoDB
The API completely abandons the standard "MVC" mess and embraces a strict **Domain-Driven Repository Pattern**:

```mermaid
graph TD;
    Request-->Controller;
    Controller-->DTO_Validation;
    DTO_Validation-->Service_Layer_BusinessLogic;
    Service_Layer_BusinessLogic-->Repository_Layer_CRUD;
    Repository_Layer_CRUD-->MongoDB;
```

#### Key Backend Features:
- **UUID Entity Tracking**: All database IDs are formatted as custom UUIDs (`USR-xxx`, `JOB-xxx`) for cross-platform analytics integration.
- **Strict Database Foundation**: Models enforce Soft Deletes (`isDeleted`), Audit Fields (`updatedBy`, `version`), and Text Indexing.
- **Request Tracing**: Every single API request is stamped with a UUID and logged via `Winston` + `Morgan`.
- **Custom Error Classes**: Specific error classes (`BadRequest`, `Validation`) are caught globally and formatted into standard JSON responses.
- **State Machines**: Applications and Jobs follow strict state machine lifecycles, preventing impossible actions (e.g. editing a job after it starts).
- **Security**: Rate Limiting, Helmet headers, CORS, JWT access/refresh tokens with Database blacklisting.

### Frontend Structure: Flutter (Feature-First MVVM)
- **State Management**: Riverpod (Strict unidirectional data flow).
- **Networking**: Dio interceptors automatically append JWTs and handle silent token refreshing.
- **Routing**: GoRouter handles deep-linking and Auth-Guards natively.
- **Immutability**: DTOs are mapped to Freezed models for absolute type safety.

---

## 📂 Repository Structure
Every folder contains its own `README.md` for specific deep-dives.

```
hirelink/
│
├── app/                  # Flutter Application
│   ├── lib/
│   └── pubspec.yaml
│
└── server/               # Node.js Enterprise API
    ├── config/           # Envs and Database connection
    ├── constants/        # Enums, Status Codes, Roles
    ├── controllers/      # HTTP Req/Res handlers
    ├── services/         # Core Business Logic
    ├── repositories/     # Pure Database CRUD abstraction
    ├── dto/              # Data Transfer Objects
    ├── models/           # Mongoose Schemas (Soft Delete, Audits)
    ├── routes/           # API versioning (/api/v1/)
    ├── middlewares/      # Request IDs, JWT validation
    ├── validators/       # Strict express-validator rules
    ├── helpers/          # Standardized formatters
    ├── utils/            # Winston Loggers
    ├── errors/           # Custom Error Extensors
    ├── seeders/          # Massive Database Seeders
    ├── docs/             # Swagger / OpenAPI
    └── server.js         # Entry Point
```

---

## 📖 API Documentation (Swagger)
The API is completely self-documenting. 
Run the backend and visit `/api/docs` to test endpoints, view request payloads, and read the strict API contracts.

---

## 🚀 Quick Start (Development)

### Backend
1. Copy `.env.example` to `.env` and fill in your MongoDB URI.
2. `cd server`
3. `npm install`
4. `npm run dev`

### Frontend
1. Ensure the backend is running locally.
2. `cd app`
3. `flutter pub get`
4. `flutter run`
