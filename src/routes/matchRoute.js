import {
  addMatch,
  getByUserId,
  removeMatch,
  resetUserMatches,
} from '../controllers/matchController.js';

export const match = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.post('/', addMatch);
  fastify.get('/getByUserId/:userId', getByUserId);
  fastify.delete('/:_id', removeMatch);
  fastify.delete('/resetUser/:userId', resetUserMatches);

  done();
};
