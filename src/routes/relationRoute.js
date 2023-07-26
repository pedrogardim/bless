import {
  getRelationBack,
  addRelation,
  undoRelation,
  getRelations,
  removeRelations,
  getReceivedLikes,
  switchRelationType,
} from '../controllers/relationController.js';

export const relation = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/:userId/:type', getRelations);
  fastify.delete('/:userId', removeRelations);
  fastify.get('/getReceivedLikes/:userId', getReceivedLikes);
  fastify.get('/getRelationBack/:userId/:targetUserId', getRelationBack);
  fastify.post('/', addRelation);
  fastify.put('/undoRelation', undoRelation);
  fastify.put('/switchRelationType', switchRelationType);
  done();
};
