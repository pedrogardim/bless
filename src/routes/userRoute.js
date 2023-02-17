import {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  loginSignup,
  getUserBy,
  getCards,
  deleteUser,
} from '../controllers/userController.js';

const User = {
  type: 'object',
  properties: {
    _id: { type: 'string' },
    name: { type: 'string' },
  },
};

const getUsersOpts = {
  schema: {
    response: {
      200: {
        type: 'array',
        users: User,
      },
    },
  },
  handler: getUsers,
};

export const user = (fastify, _, done) => {
  // fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getUsers);
  fastify.post('/', addUser);
  fastify.get('/:_id', getUserById);
  fastify.put('/:_id', updateUser);
  fastify.delete('/:_id', deleteUser);
  fastify.get('/getBy/:key/:value', getUserBy);
  fastify.post('/loginSignup', loginSignup);
  fastify.post('/getCards', getCards);

  done();
};
