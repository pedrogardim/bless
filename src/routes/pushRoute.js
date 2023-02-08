import { sendPushNotification } from '../controllers/pushController.js';

export const push = (fastify, _, done) => {
  fastify.post('/', sendPushNotification);
  done();
};
