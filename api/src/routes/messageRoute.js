import { addMessage, getMessages } from '../controllers/messageController.js';

export const message = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.post('/', addMessage);
  fastify.get('/:conversationId', getMessages);

  done();
};
