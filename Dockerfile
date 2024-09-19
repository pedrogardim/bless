FROM node:18-alpine AS base
WORKDIR /app
COPY apps/server ./apps/server
COPY packages ./packages
COPY yarn.lock ./
COPY *.json ./
RUN yarn install --frozen-lockfile
CMD ["yarn", "dev"]