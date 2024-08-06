import {
  getPostById,
  getPostsMyFeed,
  getMyPosts,
  addPost,
  updatePost,
  toggleReaction,
  deletePost,
} from '../controllers/postsController.js';

export const posts = (fastify, _, done) => {
  fastify.addHook('onRequest', request => request.jwtVerify());

  fastify.get('/:_id', getPostById);
  fastify.get('/my_feed/:userId', getPostsMyFeed);
  fastify.get('/my_posts/:userId', getMyPosts);
  fastify.post('/', addPost);
  fastify.put('/:_id', updatePost);
  fastify.patch('/toggleReaction', toggleReaction);
  fastify.delete('/:_id', deletePost);

  done();
};
