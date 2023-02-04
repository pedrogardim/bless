import { addRelation } from '../controllers/relationController.js';

export const relation = (fastify, _, done) => {
  fastify.post('/', addRelation);
  done();
};
