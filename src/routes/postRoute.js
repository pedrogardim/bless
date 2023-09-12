import {
  getPostById,
  getPostsFeed,
  getUserPosts,
  addPost,
  updatePost,
  deletePost,
} from '../controllers/postController.js';

export const post = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/:_id', getPostById);
  fastify.get('/feed/:userId', getPostsFeed);
  fastify.get('/userPosts/:userId', getUserPosts);
  fastify.post('/', addPost);
  fastify.put('/:_id', updatePost);
  fastify.delete('/:_id', deletePost);

  done();
};
