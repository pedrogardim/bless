import { loginSignup, joinVideoRoom } from '../controllers/authController.js';

export const auth = (fastify, _, done) => {
  fastify.post('/loginSignup', (req, reply) =>
    loginSignup(fastify, req, reply),
  );
  fastify.get('/joinVideoRoom/:roomId/:userId', joinVideoRoom);

  done();
};
