import {
  getPostById,
  getPostsMyFeed,
  getMyPosts,
  addPost,
  updatePost,
  deletePost,
} from '../controllers/postController.js';

export const post = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/:_id', getPostById);
  fastify.get('/my_feed/:userId', getPostsMyFeed);
  fastify.get('/my_posts/:userId', getMyPosts);
  fastify.post('/', addPost);
  fastify.put('/:_id', updatePost);
  fastify.delete('/:_id', deletePost);

  done();
};
