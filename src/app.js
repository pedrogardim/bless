import fastify from 'fastify';
import multipart from '@fastify/multipart';
import jwt from '@fastify/jwt';

import socketio from 'fastify-socket.io';

import cookie from '@fastify/cookie';
import cors from '@fastify/cors';

import mongoose from 'mongoose';

import { ad } from './routes/adRoute.js';
import { auth } from './routes/authRoute.js';
import { match } from './routes/matchRoute.js';
import { message } from './routes/messageRoute.js';
import { push } from './routes/pushRoute.js';
import { recommendation } from './routes/recommendationsRoute.js';
import { relation } from './routes/relationRoute.js';
import { report } from './routes/reportRoute.js';
import { settings } from './routes/settingsRoute.js';
import { stats } from './routes/statsRoute.js';
import { storage } from './routes/storageRoute.js';
import { user } from './routes/userRoute.js';
import { rewards } from './routes/rewardsRoute.js';
import { test } from './routes/testRoute.js';
import { posts } from './routes/postsRoute.js';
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
  app.register(ad, { prefix: '/api/v1/ads' });
  app.register(auth, { prefix: '/api/v1/auth' });
  app.register(match, { prefix: '/api/v1/matches' });
  app.register(message, { prefix: '/api/v1/messages' });
  app.register(push, { prefix: '/api/v1/push' });
  app.register(relation, { prefix: '/api/v1/relations' });
  app.register(recommendation, { prefix: '/api/v1/recommendations' });
  app.register(report, { prefix: '/api/v1/report' });
  app.register(settings, { prefix: '/api/v1/settings' });
  app.register(stats, { prefix: '/api/v1/stats' });
  app.register(storage, { prefix: '/api/v1/storage' });
  app.register(user, { prefix: '/api/v1/users' });
  app.register(rewards, { prefix: '/api/v1/rewards' });
  app.register(test, { prefix: '/api/v1/test' });
  app.register(posts, { prefix: '/api/v1/posts' });

  await app.ready();
  app.io.on('connect', socketHandler);

  return app;
};
