import Fastify from 'fastify';
import mongoose from 'mongoose';
import config from './config.js';
import userRoutes from './user/userRoute.js';

const fastify = Fastify({
  logger: true,
});

mongoose
  .connect(config.mongo.host)
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

userRoutes.forEach((route, index) => {
  fastify.route(route);
});

/**
 * Run the server!
 */
const start = async () => {
  try {
    await fastify.listen({ port: config.port });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
