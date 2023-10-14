export const test = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/', () => true);
  done();
};
