import { addMessage, getMessages } from '../controllers/messageController.js';

export const message = (fastify, _, done) => {
  fastify.post('/', addMessage);
  fastify.get('/:conversationId', getMessages);

  done();
};
