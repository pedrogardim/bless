import { reportUser } from '../controllers/reportController.js';

export const report = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.post('/', reportUser);
  done();
};
