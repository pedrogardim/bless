import { getAds } from '../controllers/adController.js';

export const ad = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getAds);
  done();
};
