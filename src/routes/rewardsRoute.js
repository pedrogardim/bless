import { getUserReferrals } from '../controllers/rewardController.js';

export const rewards = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/getReferrals/:id', getUserReferrals);
  done();
};
