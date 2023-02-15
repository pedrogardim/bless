import { getRelation, addRelation } from '../controllers/relationController.js';

export const relation = (fastify, _, done) => {
  fastify.get('/:userId/:targetUserId', getRelation);
  fastify.post('/', addRelation);
  done();
};
