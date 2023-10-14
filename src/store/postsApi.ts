import { createApi } from '@reduxjs/toolkit/query/react';
import { SocialPost } from 'types/posts';
import { authBaseQuery } from 'utils/http';

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: authBaseQuery,
  endpoints: builder => ({
    getMyPosts: builder.query<SocialPost[], string>({
      query: _id => `posts/my_posts/${_id}`
    }),
    getMyFeed: builder.query<SocialPost[], string>({
      query: _id => `posts/my_feed/${_id}`
    }),
    getPost: builder.query<SocialPost, string>({
      query: _id => `posts/${_id}`
    }),
    addPost: builder.mutation({
      query: postData => ({
        url: 'posts',
        method: 'POST',
        body: { postData }
      })
    }),
    updatePost: builder.mutation({
      query: ({ _id, postData }) => ({
        url: `posts/${_id}`,
        method: 'PUT',
        body: { postData }
      })
    }),
    deletePost: builder.mutation({
      query: _id => ({
        url: `posts/${_id}`,
        method: 'DELETE'
      })
    }),
    toggleReaction: builder.mutation({
      query: reaction => ({
        url: 'posts/toggleReaction',
        method: 'PATCH',
        body: reaction
      })
    })
  })
});

export const {
  useAddPostMutation,
  useGetMyPostsQuery,
  useLazyGetMyPostsQuery,
  useLazyGetMyFeedQuery,
  useGetPostQuery,
  useGetMyFeedQuery,
  useUpdatePostMutation,
  useDeletePostMutation,
  useToggleReactionMutation
} = postsApi;
