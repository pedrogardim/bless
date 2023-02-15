import fastify from 'fastify';
import multipart from '@fastify/multipart';
// import dotenv from 'dotenv';
// dotenv.config();

import socketio from 'fastify-socket.io';

import cookie from '@fastify/cookie';
import mongoose from 'mongoose';

import { user } from './routes/userRoute.js';
import { relation } from './routes/relationRoute.js';
import { match } from './routes/matchRoute.js';
import { message } from './routes/messageRoute.js';
import { push } from './routes/pushRoute.js';
import { settings } from './routes/settingsRoute.js';
import { ad } from './routes/adRoute.js';
import { storage } from './routes/storageRoute.js';
import { socketHandler } from './controllers/socketController.js';

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

export const build = async (opts = {}) => {
  const app = fastify(opts);

  app.register(cookie);
  app.register(socketio);
  app.register(multipart, { attachFieldsToBody: true });
  app.register(user, { prefix: '/api/v1/users' });
  app.register(relation, { prefix: '/api/v1/relations' });
  app.register(match, { prefix: '/api/v1/matches' });
  app.register(message, { prefix: '/api/v1/messages' });
  app.register(push, { prefix: '/api/v1/push' });
  app.register(settings, { prefix: '/api/v1/settings' });
  app.register(ad, { prefix: '/api/v1/ads' });
  app.register(storage, { prefix: '/api/v1/storage' });

  await app.ready();
  app.io.on('connect', socketHandler);

  return app;
};
