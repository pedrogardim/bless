import { getSettings } from '../controllers/settingsController.js';

export const settings = (fastify, _, done) => {
  fastify.get('/', getSettings);

  done();
};
