# Bless

> Faith-forward dating, engineered as a **Type-Safe Modular Monolith**.

<!-- Logo placeholder: heart with a flame (Passion + Faith) -->
<p align="center">
  <img src="./assets/logo.svg" alt="Bless — heart with flame" width="120" />
</p>

<p align="center">
  <strong>Passion + Faith.</strong> A modern Christian dating app rebuilt from a legacy JS/REST monolith into an end-to-end typed TypeScript system.
</p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="tRPC" src="https://img.shields.io/badge/tRPC-2596BE?style=for-the-badge&logo=trpc&logoColor=white" />
  <img alt="React Native / Expo" src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" />
  <img alt="TanStack Query" src="https://img.shields.io/badge/TanStack%20Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" />
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img alt="Redis" src="https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" />
  <img alt="Vitest" src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" />
  <img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img alt="NativeWind" src="https://img.shields.io/badge/NativeWind-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

---

## The Architectural Pivot (The "Why")

Bless began as a **legacy JavaScript REST/Express monolith**: untyped controllers, drifting DTO contracts, Redux/RTK Query prop-drilling, and no automated coverage of match or energy rules.

| Legacy bottleneck              | Engineering cost                                      |
| ------------------------------ | ----------------------------------------------------- |
| REST + hand-written DTOs       | Contract drift → runtime surprises                    |
| Untyped controllers            | Bugs surface in production, not CI                    |
| Redux + RTK Query plumbing     | Slow DX; heavy glue between screen and API            |
| No integration coverage        | Match / energy edges lived as tribal knowledge        |

The rewrite is a **TypeScript Modular Monolith** (Turborepo): one tRPC contract, TanStack Query on the client, domain modules behind Fastify, and data-tier primitives where they belong — Redis TTLs, MongoDB `2dsphere`, Dockerized Vitest.

| Win            | Outcome                                                                 |
| -------------- | ----------------------------------------------------------------------- |
| **DX**         | Schema changes break the Expo app at compile time, not in a user session |
| **Reliability**| Match + energy flows run against real MongoDB/Redis in CI               |

---

## Core Architectural Highlights

### End-to-End Type Safety (tRPC + TanStack Query)

REST forced a permanent translation layer: server shapes, client types, and Redux stores that never quite agreed. Bless collapses that into a single contract:

- **Shared Zod schemas** (`@bless/types`) define procedure inputs and outputs.
- **Domain routers** compose into one `AppRouter` — no parallel REST controllers.
- **Expo consumes tRPC + TanStack Query hooks** — Redux/RTK Query removed from the critical path.

Schema is the API. Feature work is: add a procedure, wire a hook.

[Explore the codebase](apps/server/modules/)

<details>
<summary><b>🔍 View a 10-second Type-Safe Contract Example</b></summary>

```ts
// Server — domain router
export const userRouter = t.router({
  getCurrent: procedure.query(({ ctx }) => getUserById(ctx.user.userId)),
});

// Client — fully typed; no DTO mapping
const { data: user } = trpc.user.getCurrent.useQuery();
//        ^? User
```

</details>

### Passwordless Security Engine (Redis OTP)

Passwordless auth keeps secrets short-lived and out of MongoDB:

```
Request OTP  →  Generate code  →  Store in Redis (TTL)  →  Deliver (dev: console)
      ↓
Verify OTP   →  Compare against Redis  →  Invalidate key  →  Issue JWT
```

| Step       | Architectural role                                              |
| ---------- | --------------------------------------------------------------- |
| **Request**  | Normalize email → mint 6-digit OTP                            |
| **Cache**    | Redis `email_otp:{email}` with **5-minute TTL** (single source of truth) |
| **Verify**   | Compare against cache; fail closed on mismatch                |
| **Consume**  | Delete key (single-use) → sign **JWT** for authenticated procedures |

TTL + delete-on-verify bounds leak window. In development, OTP is written to the **server console** — full auth loop, no external email API.

[Check Auth Module](apps/server/modules/auth/)

### Geospatial Recommendation Engine

Proximity is a database problem, not a Node event-loop problem.

User locations are typed **GeoJSON Points** with explicit coordinates `[longitude, latitude]` — not `Mixed` — and indexed with MongoDB **`2dsphere`**. Recommendation regeneration opens the aggregation with **`$geoNear`**, so distance and radius filtering run inside MongoDB’s geospatial engine:

| Concern        | Where it runs                                      |
| -------------- | -------------------------------------------------- |
| Near + radius  | `$geoNear` on `2dsphere` (sub-10ms proximity)      |
| Preference cut | Pipeline `$match` (age, gender, swipes, filters)   |
| Ranking        | Affinity / distance sort → `$limit`                |

Affinity scoring stays in the application layer. The expensive “who is near me?” query never materializes a candidate dump on the Node.js thread.

### Automated Confidence (Vitest + Docker)

Integration specs hit **real MongoDB + Redis** (Docker), not hollow mocks:

- **Bidirectional Match** — mutual like / like-back creates a match and applies connection energy rewards.
- **Energy / Limits** — depletion blocks below zero; rewards clamp at the configured ceiling.

Regressions in courtship economics fail CI before they ship.

---

## System Architecture Diagram

```mermaid
flowchart TB
  subgraph Client["Expo / React Native"]
    UI[Screens & UIKit]
    TQ[TanStack Query]
    TRPCClient[tRPC Client Hooks]
    UI --> TQ --> TRPCClient
  end

  subgraph Edge["Fastify Modular Monolith"]
    Contract["API Contract — AppRouter (tRPC)"]
    TRPCClient --> Contract

    subgraph Modules["Domain Modules"]
      Auth[Auth]
      User[User]
      Relation[Relation]
      Match[Match]
      Message[Message]
      Notification[Notification]
    end

    Contract --> Auth
    Contract --> User
    Contract --> Relation
    Contract --> Match
    Contract --> Message
    Contract --> Notification
  end

  subgraph Data["Data Tier"]
    Mongo[(MongoDB<br/>Mongoose · 2dsphere)]
    Redis[(Redis<br/>OTP TTL · cache)]
  end

  Auth --> Redis
  Auth --> Mongo
  User --> Mongo
  Relation --> Mongo
  Match --> Mongo
  Message --> Mongo
  Notification --> Mongo
```

**ASCII (module map):**

```
┌─────────────────────────────────────────────────────────────┐
│                     Expo App (NativeWind)                   │
│              tRPC hooks  →  TanStack Query cache            │
└─────────────────────────────┬───────────────────────────────┘
                              │ typed procedures
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Fastify + tRPC  —  AppRouter contract          │
│  ┌──────┐ ┌──────┐ ┌─────────┐ ┌───────┐ ┌─────────┐ ┌────┐ │
│  │ Auth │ │ User │ │Relation │ │ Match │ │ Message │ │Noti│ │
│  └──┬───┘ └──┬───┘ └────┬────┘ └───┬───┘ └────┬────┘ └─┬──┘ │
└─────┼────────┼──────────┼──────────┼──────────┼────────┼────┘
      │        │          │          │          │        │
      ▼        ▼          ▼          ▼          ▼        ▼
   Redis     MongoDB ───────────────────────────────────►
   (OTP)     (users · relations · matches · messages)
```

---

## Tech Stack

| Layer         | Technologies                                                                 |
| ------------- | ---------------------------------------------------------------------------- |
| **Backend**   | TypeScript · Fastify · tRPC · Zod · Mongoose / MongoDB · Redis · JWT         |
| **Frontend**  | Expo / React Native · tRPC · TanStack Query · NativeWind · `@bless/types`    |
| **Dev / Test**| Turborepo · pnpm · Vitest · Docker Compose · Mongo Express · tsx             |

---

## Local Development (DX Focused)

**Prerequisites:** Node.js 20+ · [pnpm](https://pnpm.io) (`corepack enable`) · Docker Compose

```bash
git clone <your-repo-url> && cd bless
pnpm install
cp apps/server/.env.example apps/server/.env   # set JWT_SECRET
docker compose up -d mongo redis mongo-express # Mongo :27017 · Redis :6379 · UI :8082
pnpm dev                                       # Fastify/tRPC + Expo via Turborepo
```

| Service        | Port    | Role                          |
| -------------- | ------- | ----------------------------- |
| MongoDB        | `27017` | Primary store (`bless`)       |
| Redis          | `6379`  | OTP TTL cache                 |
| Mongo Express  | `8082`  | Optional document explorer    |

**Auth DX:** in development, OTP is printed to the **server console** — no Resend/API key required to complete the JWT loop.

**Tests** (Mongo + Redis up):

```bash
pnpm --filter @bless/server test
```

---

<p align="center">
  <sub>Bless — Passion + Faith. Engineered for type safety, proximity performance, and testable matching economics.</sub>
</p>
```