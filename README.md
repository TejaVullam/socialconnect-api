# SocialConnect API

A production-grade backend learning project designed to enforce modular architecture, strict TypeScript rules, and enterprise-grade CI/CD standards.

[![CI Pipeline](https://github.com/YOUR_USERNAME/socialconnect-api/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/socialconnect-api/actions/workflows/ci.yml)

## Project Architecture
This project uses a feature-based modular architecture.

```mermaid
graph TD
    Client[Client Request] --> App[Express App]
    App --> Middleware[Global Middleware / Logger]
    Middleware --> Modules[Feature Modules]
    Modules --> Auth[Auth Module]
    Modules --> Users[Users Module]
    Modules --> Health[Health Module]
    Auth --> DB[(PostgreSQL)]
    Users --> DB
    Health --> DB
    Health --> Cache[(Redis)]
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/socialconnect-api.git
   cd "SocialConnect API"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   *(This also installs Husky Git hooks automatically)*

3. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file if necessary. Defaults will work for local development.

4. **Start the Infrastructure**
   ```bash
   docker compose up -d postgres redis
   ```

5. **Start the Development Server**
   ```bash
   npm run dev
   ```

## Environment Variables
- `PORT`: Application port (default: 3000)
- `NODE_ENV`: 'development', 'production', or 'test'
- `LOG_LEVEL`: Winston log level (debug, info, warn, error)
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `JWT_SECRET`: Secret for signing JWTs
- `JWT_REFRESH_SECRET`: Secret for signing Refresh Tokens

## Feature Roadmap
- [x] Task 1: Project Bootstrap & Strict Standards Enforcement
- [ ] Task 2: Database Setup & User Schema
- [ ] Task 3: Authentication & JWT
- [ ] Task 4: Posts Module

## Testing & Quality Commands
- **Lint**: `npm run lint`
- **Format**: `npm run format`
- **Test**: `npm test`
- **Coverage**: `npm run test:coverage` (Requires >= 80% coverage)

## Docker Commands
- `docker compose up -d`: Starts all services (App, DB, Cache)
- `docker compose up -d postgres redis`: Starts only infrastructure
- `docker compose down`: Stops all services
- `docker compose build`: Rebuilds the app container

## API Documentation
*(To be added in future tasks: Swagger/OpenAPI Link)*

## Changelog
- **v1.0.0**: Initial bootstrap and enforcement of strict repository standards (CI/CD, Husky, strict TS, multi-stage Docker).
