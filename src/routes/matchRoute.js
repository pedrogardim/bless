import {
  addMatch,
  getByUserId,
  removeMatch,
} from '../controllers/matchController.js';

export const match = (fastify, _, done) => {
  fastify.post('/', addMatch);
  fastify.get('/getByUserId/:userId', getByUserId);
  fastify.delete('/:_id', removeMatch);

  done();
};
