import boom from 'boom';
import mongoose from 'mongoose';

import Post from '../models/postsModel.js';
import Match from '../models/matchModel.js';
import {
  addPostUserInfo,
  addPostReactionsUserPicture,
} from '../utils/pipelines.js';

export const getPostById = async (req, reply) => {
  try {
    let postId = mongoose.Types.ObjectId(req.params._id);
    const postPipeline = [
      { $match: { _id: postId } },
      ...addPostUserInfo,
      ...addPostReactionsUserPicture,
    ];

    const post = (await Post.aggregate(postPipeline))[0];
    return post;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getPostsMyFeed = async (req, reply) => {
  try {
    let { userId } = req.params;
    let { page = 1, limit = 15 } = req.query;

    userId = mongoose.Types.ObjectId(userId);
    page = parseInt(page);
    limit = parseInt(limit);

    const matchesPipeline = [
      { $match: { match: userId } },
      { $unwind: '$match' },
      { $match: { match: { $ne: userId } } },
      {
        $group: {
          _id: null,
          matches: { $push: '$match' },
        },
      },
    ];

    const matches = (await Match.aggregate(matchesPipeline))[0]?.matches || [];

    const postPipeline = [
      { $match: { userId: { $in: [...matches, userId] } } },
      { $skip: (page - 1) * limit },
      { $limit: limit },
      ...addPostUserInfo,
      ...addPostReactionsUserPicture,
      { $sort: { createdAt: -1 } },
    ];

    const posts = await Post.aggregate(postPipeline);

    return posts;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getMyPosts = async (req, reply) => {
  try {
    let { userId } = req.params;
    let { page = 1, limit = 15 } = req.query;

    userId = mongoose.Types.ObjectId(userId);
    page = parseInt(page);
    limit = parseInt(limit);

    const pipeline = [
      { $match: { userId: userId } },
      { $skip: (page - 1) * limit },
      { $limit: limit },
      ...addPostUserInfo,
      ...addPostReactionsUserPicture,
      { $sort: { createdAt: -1 } },
    ];

    const posts = await Post.aggregate(pipeline);
    return posts;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const addPost = async (req, reply) => {
  try {
    const { postData } = req.body;
    postData.createdAt = new Date();
    postData.reactions = [];
    const post = await Post.create(postData);
    return post;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const updatePost = async (req, reply) => {
  try {
    const _id = req.params._id;
    const postData = req.body.postData;
    const post = await Post.updateOne({ _id }, { $set: postData });
    return post;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const deletePost = async (req, reply) => {
  try {
    const postId = mongoose.Types.ObjectId(req.params._id);
    const removedPost = await Post.findOneAndDelete({ _id: postId });
    return removedPost;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const toggleReaction = async (req, reply) => {
  try {
    let { reaction, userId, postId } = req.body;
    postId = mongoose.Types.ObjectId(postId);
    userId = mongoose.Types.ObjectId(userId);

    let pullResult, updateResult, addResult;

    pullResult = await Post.updateOne(
      {
        _id: postId,
        reactions: {
          $elemMatch: { userId: userId, type: reaction },
        },
      },
      { $pull: { reactions: { userId: userId } } },
    );

    if (pullResult.matchedCount === 0) {
      updateResult = await Post.updateOne(
        { _id: postId, 'reactions.userId': userId },
        { $set: { 'reactions.$.type': reaction } },
      );

      if (updateResult.matchedCount === 0) {
        addResult = await Post.updateOne(
          { _id: postId, 'reactions.userId': { $ne: userId } },
          {
            $addToSet: {
              reactions: { userId: userId, type: reaction },
            },
          },
        );
      }
    }

    return {
      pullResult: pullResult?.modifiedCount,
      updateResult: updateResult?.modifiedCount,
      addResult: addResult?.modifiedCount,
    };
  } catch (err) {
    throw boom.boomify(err);
  }
};
