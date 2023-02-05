import fastify from "fastify";
import socketio from "fastify-socket.io";
import swagger from "@fastify/swagger";
import cookie from "@fastify/cookie";
import dotenv from "dotenv";

import mongoose from "mongoose";

import { user } from "./routes/userRoute.js";
import { relation } from "./routes/relationRoute.js";
import { match } from "./routes/matchRoute.js";
import { message } from "./routes/messageRoute.js";
import { socketHandler } from "./controllers/socketController.js";

dotenv.config();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

export const build = async (opts = {}) => {
  const app = fastify(opts);

  app.register(cookie);
  app.register(socketio);
  app.register(user, { prefix: "/api/v1/users" });
  app.register(relation, { prefix: "/api/v1/relations" });
  app.register(match, { prefix: "/api/v1/matches" });
  app.register(message, { prefix: "/api/v1/messages" });

  await app.register(swagger, {
    exposeRoute: true,
    routePrefix: "/docs",
    swagger: {
      info: { title: "bless-api" },
    },
  });

  await app.ready();
  app.io.on("connect", socketHandler);

  app.swagger();

  return app;
};
