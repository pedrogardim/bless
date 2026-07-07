FROM node:20-alpine AS base
WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc turbo.json ./
COPY apps/server/package.json ./apps/server/
COPY packages ./packages
COPY apps/server ./apps/server

RUN pnpm install --frozen-lockfile

WORKDIR /app/apps/server

ENV NODE_ENV=production
EXPOSE 3000

CMD ["pnpm", "start"]
