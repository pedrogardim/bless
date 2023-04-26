import {
  getRelationBack,
  addRelation,
  undoRelation,
  getRelations,
  removeRelations,
} from '../controllers/relationController.js';

export const relation = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/:userId', getRelations);
  fastify.delete('/:userId', removeRelations);
  fastify.get('/getRelationBack/:userId/:targetUserId', getRelationBack);
  fastify.post('/', addRelation);
  fastify.put('/undoRelation', undoRelation);
  done();
};
