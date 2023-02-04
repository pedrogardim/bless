import dotenv from 'dotenv';

import fastify from 'fastify';
import cookie from '@fastify/cookie';
import mongoose from 'mongoose';

import { user } from './routes/userRoute.js';

dotenv.config();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

export const build = (opts = {}) => {
  const app = fastify(opts);

  app.register(cookie);
  app.register(user, { prefix: '/api/v1/users' });

  return app;
};
