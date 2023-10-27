import {
  getUsers,
  getUserById,
  getUserProfile,
  addUser,
  updateUser,
  updateUserEnergy,
  getUserBy,
  deleteUser,
  getRefererLink,
} from '../controllers/userController.js';

export const user = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getUsers);
  fastify.post('/', addUser);
  fastify.get('/:_id', getUserById);
  fastify.get('/profile/:_id/:targetId', getUserProfile);
  fastify.put('/:_id', updateUser);
  fastify.put('/energy/:_id', updateUserEnergy);
  fastify.delete('/:_id', deleteUser);
  fastify.get('/getBy/:key/:value', getUserBy);
  fastify.get('/getReferrerLink/:_id', getRefererLink);

  done();
};
