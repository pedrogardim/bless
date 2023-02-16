import {
  getRelationBack,
  addRelation,
} from '../controllers/relationController.js';

export const relation = (fastify, _, done) => {
  fastify.get('/getRelationBack/:userId/:targetUserId', getRelationBack);
  fastify.post('/', addRelation);
  done();
};
