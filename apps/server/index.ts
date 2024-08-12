import * as dotenv from "dotenv";
dotenv.config();
import fastify from "fastify";
import socketio from "fastify-socket.io";
import mongoose from "mongoose";
import pino from "pino";

import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import multipart from "@fastify/multipart";
import jwt from "@fastify/jwt";
import cookie from "@fastify/cookie";

import { appRouter } from "./trpc/router";
import { createContext } from "./trpc/context";

import { ad } from "./src/routes/adRoute.js";
import { auth } from "./src/routes/authRoute.js";
import { match } from "./src/routes/matchRoute.js";
import { message } from "./src/routes/messageRoute.js";
import { push } from "./src/routes/pushRoute.js";
import { recommendation } from "./src/routes/recommendationsRoute.js";
import { relation } from "./src/routes/relationRoute.js";
import { report } from "./src/routes/reportRoute.js";
import { settings } from "./src/routes/settingsRoute.js";
import { stats } from "./src/routes/statsRoute.js";
import { storage } from "./src/routes/storageRoute.js";
import { user } from "./src/routes/userRoute.js";
import { rewards } from "./src/routes/rewardsRoute.js";
import { test } from "./src/routes/testRoute.js";
import { socketHandler } from "./src/controllers/socketController.js";

const log = pino({ transport: { target: "pino-pretty" } });

const { JWT_SECRET, MONGODB_URI, PORT } = process.env as Record<string, string>;

export const start = async () => {
  const app = fastify({ logger: log });

  app.register(cookie);
  app.register(jwt, { secret: JWT_SECRET });

  app.register(socketio);
  app.register(multipart, { attachFieldsToBody: true });
  app.register(ad, { prefix: "/api/v1/ads" });
  app.register(auth, { prefix: "/api/v1/auth" });
  app.register(match, { prefix: "/api/v1/matches" });
  app.register(message, { prefix: "/api/v1/messages" });
  app.register(push, { prefix: "/api/v1/push" });
  app.register(relation, { prefix: "/api/v1/relations" });
  app.register(recommendation, { prefix: "/api/v1/recommendations" });
  app.register(report, { prefix: "/api/v1/report" });
  app.register(settings, { prefix: "/api/v1/settings" });
  app.register(stats, { prefix: "/api/v1/stats" });
  app.register(storage, { prefix: "/api/v1/storage" });
  app.register(user, { prefix: "/api/v1/users" });
  app.register(rewards, { prefix: "/api/v1/rewards" });

  app.register(fastifyTRPCPlugin, {
    prefix: "/trpc",
    trpcOptions: { router: appRouter, createContext },
  });

  await mongoose.connect(MONGODB_URI);

  console.log("MongoDB connected...");

  await app.ready();

  app.io.on("connect", socketHandler);

  await app.listen(PORT, "0.0.0.0");

  return app;
};

start();
