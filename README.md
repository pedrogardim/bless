# Bless

<p align="center">
  <img src="./apps/expo-app/assets/images/icon.png" alt="Bless app icon" width="96" />
</p>

**A Christian community app for discovering people who share your faith, matching on mutual interest, and talking in real time.**

Bless is a TypeScript Turborepo: an Expo / React Native client, a Fastify API, shared Zod types, MongoDB, Socket.io chat, and Twilio video signaling. The product was built as a full mobile + backend system and was never published to the App Store or Google Play.

<p>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Turborepo" src="https://img.shields.io/badge/Turborepo-EF4444?style=flat-square&logo=turborepo&logoColor=white" />
  <img alt="Expo" src="https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white" />
  <img alt="React Native" src="https://img.shields.io/badge/React%20Native-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img alt="Fastify" src="https://img.shields.io/badge/Fastify-000000?style=flat-square&logo=fastify&logoColor=white" />
  <img alt="tRPC" src="https://img.shields.io/badge/tRPC-2596BE?style=flat-square&logo=trpc&logoColor=white" />
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" />
  <img alt="Socket.io" src="https://img.shields.io/badge/Socket.io-010101?style=flat-square&logo=socketdotio&logoColor=white" />
  <img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />
</p>

**Highlights**

- Faith-aware profiles: denomination, faith description, interests, photos, and relationship intent
- Geospatial recommendations with `$geoNear`, mutual gender/age filters, and an affinity score
- Swipe / like / match flow with an energy economy, Gold subscription via RevenueCat, and referrals via Branch.io
- Real-time chat over Socket.io, plus Twilio video-call signaling
- Shared `@bless/types` contracts and a partial tRPC migration beside the original REST API

---

## Status

Never published to the stores. Built by **Pedro Gardim** as co-founder and full-stack engineer (2022–2024). This repository is the product codebase from that period: Expo app, Fastify server, and shared packages.

---

## What the app does

The client is an Expo Router app with English, Portuguese, and Spanish copy. After social login (Google, Apple, and Facebook), a new user completes profiling: terms, name, birthday, gender, photos, denomination, faith description, interests, location, relationship preference, and notification permission.

The main tabs are:

| Tab | What it does |
| --- | --- |
| **Discover** | Card deck of recommended people. Swipe or tap to like, dislike, or superlike. Filters cover distance, age, gender, children, and relationship intent. Sort by affinity or distance. |
| **Connections** | Matches, likes sent, likes received, and dislikes. Opening a received like can spend energy on the free plan. |
| **Chat** | Match inbox with text, image, and audio messages. |
| **Profile** | Own profile, photos, interests, preferences, energy, Gold paywall, and referrals. |

Other product behavior visible in the code:

- **Energy.** Likes, dislikes, superlikes, revealing a received like, changing sort, and reloading recommendations cost energy. Completing profile fields awards energy. A match awards energy to both people. Gold users bypass the energy floor.
- **Affinity.** Recommendation scoring combines church match and shared interests. Distance is computed from stored coordinates.
- **Safety.** Users can report or block someone, and delete a match (which also deletes the chat).
- **Referrals.** Branch.io deep links attribute signups; referrers are rewarded after a referred user's first like and first connection.
- **Push.** Expo push tokens are stored on the user and used for message / like / connect notifications.
- **Video.** Matched users can start a Twilio video call; Socket.io carries ring / answer / hang-up events.

<p align="center">
  <img src="./apps/expo-app/assets/images/onboarding-image1-2x.png" alt="Bless onboarding artwork" width="180" />
  <img src="./apps/expo-app/assets/images/onboarding-image2.jpg" alt="Bless onboarding artwork" width="180" />
  <img src="./apps/expo-app/assets/images/onboarding-image3.jpg" alt="Bless onboarding artwork" width="180" />
  <img src="./apps/expo-app/assets/images/onboarding-image4.jpg" alt="Bless onboarding artwork" width="180" />
</p>

---

## Architecture

```mermaid
flowchart LR
  subgraph Mobile["apps/expo-app · Expo Router"]
    UI[Screens and UIKit]
    RQ[TanStack Query / tRPC]
    REST[Axios REST client]
    SIOClient[Socket.io client]
    UI --> RQ
    UI --> REST
    UI --> SIOClient
  end

  subgraph API["apps/server · Fastify"]
    TRPC["/trpc · AppRouter"]
    HTTP["/api/v1 · REST routes"]
    SIO[Socket.io]
    JWT[JWT auth]
    TRPC --> JWT
    HTTP --> JWT
  end

  subgraph Data["Data and services"]
    Mongo[(MongoDB / Mongoose)]
    S3[AWS S3 signed uploads]
    Twilio[Twilio Video]
    ExpoPush[Expo Push]
    Branch[Branch.io]
  end

  RQ --> TRPC
  REST --> HTTP
  SIOClient --> SIO
  TRPC --> Mongo
  HTTP --> Mongo
  HTTP --> Twilio
  HTTP --> ExpoPush
  HTTP --> Branch
  TRPC --> S3
```

### Monorepo layout

```
apps/
  expo-app/     Expo Router client, NativeWind UI kit, Storybook, Maestro flows
  server/       Fastify process: REST routes, tRPC routers, Socket.io, Mongoose models
packages/
  types/        Shared Zod schemas and TypeScript types (@bless/types)
  settings/     Shared energy costs and recharge values (@bless/settings)
```

Yarn workspaces + Turborepo run `dev`, `build`, and `typecheck` across the repo.

### How mobile talks to the API

The server boots from `apps/server/index.ts`. It connects Mongoose, registers JWT, mounts REST under `/api/v1`, mounts tRPC at `/trpc`, and attaches Socket.io.

Two client paths exist at the same time:

1. **REST (majority of the shipped client).** `apps/expo-app/src/utils/http.js` calls `${API_SERVER_URL}/api/v1/...` with a Bearer JWT from AsyncStorage. Auth, matches, messages, push, reports, rewards, and most profile reads still go through this path. Redux Toolkit holds session and list state.
2. **tRPC (in-progress typed path).** `apps/expo-app/modules/common/trpc.tsx` creates a tRPC + TanStack Query client. Discover recommendations, swipe save/undo, and S3 signed uploads use tRPC hooks. The `AppRouter` type is re-exported from `@bless/types`.

tRPC procedures that need a user run through an auth middleware that verifies the same JWT. SuperJSON is the transformer on both sides.

### Realtime

`apps/expo-app/src/context/socket.js` opens a Socket.io connection to `API_SERVER_URL`. Chat joins a room per match, emits `message`, and listens for `newMessage`. Video calls use `newCall`, `answerCall`, `endCall`, and `setRemoteCam`. The server keeps an in-memory socket handler and asks Twilio to complete the video room when a call ends.

### Data model highlights

| Collection | Role |
| --- | --- |
| **User** | Email, social auth ids, profile (faith, church, interests, photos), preferences, discovery filters, GeoJSON-like location, energy, plan / `goldUntil`, Expo push tokens, referral fields, cached recommendation ids |
| **Relation** | One document per user; `swipes[]` stores like / dislike / superlike against another user id |
| **Match** | Pair of user ids, last message preview, optional instant-match flag |
| **Message** | Conversation id, text, image, audio, delivery flags |
| **Post** | User posts with caption, image, reactions, location (API present; feed assets remain in the client) |
| **Report** | Reporter, target, optional match id, message |
| **DeletedUser** | Snapshot of a deleted account plus related matches and relations |

Recommendations run as a MongoDB aggregation: optional `$geoNear` within the user's distance filter, then `$match` on photos, invisible mode, mutual gender preference, age window, children, and relationship intent. Affinity is added in the pipeline from church equality and interest overlap. `$geoNear` expects a `2dsphere` index on `location`.

---

## Tech stack

| Layer | Technologies |
| --- | --- |
| **Mobile** | Expo 49, React Native 0.72, Expo Router, NativeWind, Redux Toolkit, Zustand, TanStack Query, tRPC client, Socket.io client, i18next |
| **API** | Node 18, Fastify 4, tRPC 11, Zod, Mongoose 6, Socket.io, JWT, Pino |
| **Data / media** | MongoDB, AWS S3 presigned uploads |
| **Product services** | Twilio Video, Expo Push, Branch.io, RevenueCat, Google / Apple / Facebook auth |
| **Repo / UI** | Yarn 1 workspaces, Turborepo, Storybook for the UI kit, Maestro flows, Docker |

---

## Notable engineering decisions

- **Shared contracts.** User, relation, match, energy, and recommendation shapes live in `@bless/types` as Zod schemas, so the server modules and the Expo app import the same types.
- **Geospatial matching in the database.** Nearby candidates are selected with `$geoNear` instead of loading the user table into Node and filtering in memory.
- **Energy as a shared rule set.** Swipe costs and recharge values live in `@bless/settings` and are applied on both the client (optimistic UI) and the tRPC relation service (authoritative debit).
- **Incremental typing.** New work landed as TypeScript modules (`modules/user`, `relation`, `recommendation`, `storage`, `match`) while the original JavaScript REST controllers kept serving the production client.
- **Direct-to-storage uploads.** The API issues a short-lived S3 PUT URL; the phone uploads the image bytes itself.
- **Design system in-repo.** `apps/expo-app/uikit` is a NativeWind component library with Storybook stories for buttons, inputs, energy meters, and profile chrome.

---

## Run locally

Requirements: Node 18, Yarn 1.22, MongoDB, and the Expo tooling for a dev client.

### 1. Install

```bash
yarn install
```

### 2. Configure environment

```bash
cp apps/server/.env.example apps/server/.env
cp apps/expo-app/.env.example apps/expo-app/.env
cp apps/expo-app/credentials/google-services.json.example apps/expo-app/credentials/google-services.json
cp apps/expo-app/credentials/google-services.plist.example apps/expo-app/credentials/google-services.plist
```

Fill in MongoDB, JWT, and any third-party keys you actually need. Placeholder Google service files are enough to boot config; real Firebase / Google Sign-In needs files from your own project.

Create a `2dsphere` index if you want distance recommendations:

```js
db.users.createIndex({ location: "2dsphere" })
```

### 3. Start the API

```bash
yarn workspace @bless/server dev
```

The process reads `apps/server/.env`, listens on `PORT` (default in the example: `8080`), and serves REST at `/api/v1` and tRPC at `/trpc`.

### 4. Start the app

Set `API_SERVER_URL` in `apps/expo-app/.env` to the machine the phone or simulator can reach (`http://localhost:8080` on a simulator; your LAN IP on a device).

```bash
yarn workspace @bless/expo-app dev
```

Other useful scripts:

```bash
yarn dev            # turbo: server + Expo together
yarn typecheck
yarn workspace @bless/expo-app storybook
```

### Docker (API)

The image installs the server workspace and starts `@bless/server`. Pass runtime secrets as environment variables; do not bake them into the image.

```bash
docker build -t bless-server .
docker run --rm -p 8080:8080 --env-file apps/server/.env bless-server
```

---

## Repository notes

- Root and app `.env.example` files list configuration keys with empty or local placeholder values.
- Google service files and any GCP service-account JSON stay untracked; only `.example` templates are committed.
- Maestro flows under `apps/expo-app/maestro` cover Google login and profiling screens.
