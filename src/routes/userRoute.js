import {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  updateUserEnergy,
  getUserBy,
  deleteUser,
} from '../controllers/userController.js';

import { getCards } from '../controllers/recommendationsController.js';

export const user = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getUsers);
  fastify.post('/', addUser);
  fastify.get('/:_id', getUserById);
  fastify.put('/:_id', updateUser);
  fastify.put('/energy/:_id', updateUserEnergy);
  fastify.delete('/:_id', deleteUser);
  fastify.get('/getBy/:key/:value', getUserBy);
  fastify.post('/getCards', getCards);

  done();
};
