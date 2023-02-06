import { getAds } from '../controllers/adController.js';

export const ad = (fastify, _, done) => {
  fastify.get('/', getAds);
  done();
};
