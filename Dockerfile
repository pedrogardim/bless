FROM node:18-alpine AS base
WORKDIR /app

COPY package.json yarn.lock turbo.json ./
COPY apps/server/package.json ./apps/server/
COPY packages ./packages
COPY apps/server ./apps/server

RUN yarn install --frozen-lockfile

WORKDIR /app/apps/server

ENV NODE_ENV=production
EXPOSE 3000

CMD ["yarn", "start"]
