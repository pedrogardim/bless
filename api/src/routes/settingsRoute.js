import {
  getSettings,
  updateSettings,
} from '../controllers/settingsController.js';

export const settings = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', getSettings);
  fastify.put('/', updateSettings);

  done();
};
