FROM node:18-alpine AS base
WORKDIR /app
COPY apps/server ./apps/server
COPY packages ./packages
COPY yarn.lock ./
COPY *.json ./

ARG PORT
ARG MONGODB_URI
ARG DAILY_SWIPES
ARG RECOMMENDATION_SIZE
ARG JWT_SECRET
ARG TWILIO_ACCOUNT_SID
ARG TWILIO_AUTH_TOKEN
ARG TWILIO_API_KEY_SID
ARG TWILIO_API_KEY_SECRET
ARG BRANCHIO_KEY
ARG BRANCHIO_SECRET
ARG TELEGRAM_TOKEN
ARG TELEGRAM_CHATID
ARG AWS_ACCESS_KEY
ARG AWS_SECRET_KEY
ARG AWS_S3_BUCKET

RUN echo "PORT=$PORT" > apps/server/.env && \
    echo "MONGODB_URI=$MONGODB_URI" >> apps/server/.env && \
    echo "DAILY_SWIPES=$DAILY_SWIPES" >> apps/server/.env && \
    echo "RECOMMENDATION_SIZE=$RECOMMENDATION_SIZE" >> apps/server/.env && \
    echo "JWT_SECRET=$JWT_SECRET" >> apps/server/.env && \
    echo "TWILIO_ACCOUNT_SID=$TWILIO_ACCOUNT_SID" >> apps/server/.env && \
    echo "TWILIO_AUTH_TOKEN=$TWILIO_AUTH_TOKEN" >> apps/server/.env && \
    echo "TWILIO_API_KEY_SID=$TWILIO_API_KEY_SID" >> apps/server/.env && \
    echo "TWILIO_API_KEY_SECRET=$TWILIO_API_KEY_SECRET" >> apps/server/.env && \
    echo "BRANCHIO_KEY=$BRANCHIO_KEY" >> apps/server/.env && \
    echo "BRANCHIO_SECRET=$BRANCHIO_SECRET" >> apps/server/.env && \
    echo "TELEGRAM_TOKEN=$TELEGRAM_TOKEN" >> apps/server/.env && \
    echo "TELEGRAM_CHATID=$TELEGRAM_CHATID" >> apps/server/.env && \
    echo "AWS_ACCESS_KEY=$AWS_ACCESS_KEY" >> apps/server/.env && \
    echo "AWS_SECRET_KEY=$AWS_SECRET_KEY" >> apps/server/.env && \
    echo "AWS_S3_BUCKET=$AWS_S3_BUCKET" >> apps/server/.env
RUN yarn install --frozen-lockfile
CMD ["yarn", "dev"]