import { addMatch, getByUserId } from '../controllers/matchController.js';

export const match = (fastify, _, done) => {
  fastify.post('/', addMatch);
  fastify.get('/getByUserId/:userId', getByUserId);
  
  done();
};
