import {
  getRelationBack,
  addRelation,
} from '../controllers/relationController.js';

export const relation = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/getRelationBack/:userId/:targetUserId', getRelationBack);
  fastify.post('/', addRelation);
  done();
};
