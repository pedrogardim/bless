import { getRecommendations } from '../controllers/recommendationsController.js';

export const recommendation = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.post('/getRecommendations', getRecommendations);

  done();
};
