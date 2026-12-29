FROM node:18-alpine AS base
WORKDIR /app

COPY apps/server ./apps/server
COPY packages ./packages
COPY yarn.lock ./
COPY *.json ./

RUN yarn install --frozen-lockfile

ENV PORT=8080
EXPOSE 8080

# Runtime configuration is injected as environment variables.
# See apps/server/.env.example for the full list.
CMD ["yarn", "workspace", "@bless/server", "start"]
