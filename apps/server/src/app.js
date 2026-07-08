import fastify from "fastify";
import multipart from "@fastify/multipart";
import jwt from "@fastify/jwt";

import socketio from "fastify-socket.io";

import cookie from "@fastify/cookie";
import cors from "@fastify/cors";

import mongoose from "mongoose";

import { report } from "./routes/reportRoute.js";
import { settings } from "./routes/settingsRoute.js";
import { rewards } from "./routes/rewardsRoute.js";

import config from "./config/index.js";

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected...");
  })
  .catch((err) => console.log(err));

export const build = async (opts = {}) => {
  const app = fastify(opts);

  app.register(cookie);
  app.register(cors, {
    origin: config.allowedOriginUrls,
  });
  app.register(jwt, { secret: process.env.JWT_SECRET });
  app.register(socketio);
  app.register(multipart, { attachFieldsToBody: true });

  app.register(report, { prefix: "/api/v1/report" });
  app.register(settings, { prefix: "/api/v1/settings" });
  app.register(rewards, { prefix: "/api/v1/rewards" });

  await app.ready();

  return app;
};
