import { getStats } from '../controllers/statsController.js';

export const stats = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getStats);
  done();
};
