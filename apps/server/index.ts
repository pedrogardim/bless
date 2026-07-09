import * as dotenv from "dotenv";
dotenv.config();
import fastify from "fastify";
import socketio from "fastify-socket.io";
import mongoose from "mongoose";

import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import multipart from "@fastify/multipart";
import jwt from "@fastify/jwt";
import cookie from "@fastify/cookie";

import { appRouter } from "./trpc/router";
import { createContext } from "./trpc/context";
import { logger } from "./utils/logger";

import { socketHandler } from "./modules/socket/service";
import { createDemoUser } from "./modules/user/utils";

const { JWT_SECRET, MONGODB_URI, PORT } = process.env as Record<string, string>;

export const start = async () => {
  await mongoose.connect(MONGODB_URI);

  console.log("MongoDB connected...");

  const app = fastify({ logger });

  app.register(cookie);
  app.register(jwt, { secret: JWT_SECRET });
  app.register(socketio);
  app.register(multipart, { attachFieldsToBody: true });

  app.register(fastifyTRPCPlugin, {
    prefix: "/trpc",
    trpcOptions: { router: appRouter, createContext },
  });

  await app.ready();

  await createDemoUser();

  app.io.on("connect", socketHandler);

  await app.listen(PORT, "0.0.0.0");

  return app;
};

start();
