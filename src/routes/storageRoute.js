import { upload, remove } from '../controllers/storageController.js';

export const storage = (fastify, _, done) => {
  // fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.post('/upload', upload);
  fastify.post('/remove', remove);
  done();
};
