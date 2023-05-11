import fastify from 'fastify';
import multipart from '@fastify/multipart';
import jwt from '@fastify/jwt';

import socketio from 'fastify-socket.io';

import cookie from '@fastify/cookie';
import cors from '@fastify/cors';

import mongoose from 'mongoose';

import { auth } from './routes/authRoute.js';
import { user } from './routes/userRoute.js';
import { relation } from './routes/relationRoute.js';
import { match } from './routes/matchRoute.js';
import { message } from './routes/messageRoute.js';
import { push } from './routes/pushRoute.js';
import { settings } from './routes/settingsRoute.js';
import { ad } from './routes/adRoute.js';
import { storage } from './routes/storageRoute.js';
import { report } from './routes/reportRoute.js';
import { stats } from './routes/statsRoute.js';
import { socketHandler } from './controllers/socketController.js';

import { getSettings } from './controllers/settingsController.js';

import config from './config/index.js';

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected...');
    getSettings();
  })
  .catch(err => console.log(err));

export const build = async (opts = {}) => {
  const app = fastify(opts);

  app.register(cookie);
  app.register(cors, {
    origin: config.allowedOriginUrls,
  });
  app.register(jwt, { secret: process.env.JWT_SECRET });
  app.register(socketio);
  app.register(multipart, { attachFieldsToBody: true });
  app.register(user, { prefix: '/api/v1/users' });
  app.register(auth, { prefix: '/api/v1/auth' });
  app.register(relation, { prefix: '/api/v1/relations' });
  app.register(match, { prefix: '/api/v1/matches' });
  app.register(message, { prefix: '/api/v1/messages' });
  app.register(push, { prefix: '/api/v1/push' });
  app.register(settings, { prefix: '/api/v1/settings' });
  app.register(ad, { prefix: '/api/v1/ads' });
  app.register(storage, { prefix: '/api/v1/storage' });
  app.register(report, { prefix: '/api/v1/report' });
  app.register(stats, { prefix: '/api/v1/stats' });

  await app.ready();
  app.io.on('connect', socketHandler);

  return app;
};
