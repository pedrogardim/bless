# Bless - Modern Dating Application (Backend & API Stack)

Bless is a high-performance full-stack dating platform built with a focus on end-to-end type safety, rapid feature delivery, and optimized background processing. 

This repository houses the Monorepo containing the Fastify/tRPC server backend and the Expo React Native client application.

## 🚀 Tech Stack

- **Backend:** Node.js, Fastify, tRPC (Type-safe endpoints), Zod (Data validation)
- **Database & Cache:** MongoDB (Mongoose ODM), Redis (Performance caching layer)
- **Frontend/Client:** React Native, Expo, React Query (tRPC Client hooks)
- **Architecture:** Monorepo (Turborepo), Modular Monolith on the active TS path

## 🛠️ Local Development Setup

You can spin up the entire development infrastructure (Database, Redis, and Web Database Explorer) with a single command via Docker.

### Prerequisites
- Node.js (v20+)
- pnpm (`corepack enable`)
- Docker & Docker Compose

### Step-by-Step Onboarding

1. **Clone the repository:**
```bash
git clone <your-repo-url>
cd bless
```

2. **Setup environment variables:**
Create a `.env` file in `apps/server/` based on the `.env.example` file provided.
3. **Spin up local infrastructure (Mongo + Redis + UI Viewer):**

```bash
docker compose up -d
```

*Note: You can access the local MongoDB visual explorer at `http://localhost:8081*`
4. **Install dependencies:**
```bash
pnpm install
```

5. **Run the development servers:**
```bash
pnpm dev
```