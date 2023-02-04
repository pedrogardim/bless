import {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  loginSignup,
  getUserBy,
  getCards,
} from '../controllers/userController.js';

export const user = (fastify, _, done) => {
  // fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getUsers);
  fastify.post('/', addUser);
  fastify.get('/:_id', getUserById);
  fastify.put('/:_id', updateUser);
  fastify.get('/getBy/:key/:value', getUserBy);

  fastify.post('/loginSignup', loginSignup);
  fastify.post('/getCards', getCards);

  done();
};
