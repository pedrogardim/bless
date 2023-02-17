import {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  getUserBy,
  getCards,
  deleteUser,
} from '../controllers/userController.js';


export const user = (fastify, _, done) => {
  // fastify.addHook('onRequest', request => request.jwtVerify());

export const user = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getUsers);
  fastify.post('/', addUser);
  fastify.get('/:_id', getUserById);
  fastify.put('/:_id', updateUser);
  fastify.delete('/:_id', deleteUser);
  fastify.get('/getBy/:key/:value', getUserBy);
  fastify.post('/getCards', getCards);

  done();
};
