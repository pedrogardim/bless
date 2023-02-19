import { getSettings } from '../controllers/settingsController.js';

export const settings = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getSettings);

  done();
};
