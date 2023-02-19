import { sendPushNotification } from '../controllers/pushController.js';

export const push = (fastify, _, done) => {
  // fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.post('/', sendPushNotification);
  done();
};
