import fastify from "fastify";
import socketio from "fastify-socket.io";
import dotenv from "dotenv";

import cookie from "@fastify/cookie";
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

export const build = (opts = {}) => {
  const app = fastify(opts);

  app.register(cookie);
  app.register(socketio);
  app.register(user, { prefix: "/api/v1/users" });
  app.register(relation, { prefix: "/api/v1/relations" });
  app.register(match, { prefix: "/api/v1/matches" });
  app.register(message, { prefix: "/api/v1/messages" });

  app.ready((err) => {
    if (err) throw err;
    app.io.on("connect", socketHandler);
  });

  return app;
};
