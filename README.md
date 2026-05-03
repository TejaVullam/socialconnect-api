# SocialConnect API

A production-grade backend learning project.

## Tech Stack
- Node.js (v20)
- Express.js
- TypeScript
- PostgreSQL (Raw SQL with pg)
- Redis
- Docker & Docker Compose
- Jest + Supertest

## Getting Started

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Start the infrastructure (Postgres and Redis):
   ```bash
   docker compose up -d
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```

## Scripts
- `npm run dev`: Start development server with hot-reload.
- `npm run build`: Compile TypeScript to JavaScript.
- `npm start`: Start the production server.
- `npm run lint`: Run ESLint.
- `npm run format`: Format code with Prettier.
- `npm test`: Run Jest tests.
