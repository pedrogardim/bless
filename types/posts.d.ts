type UserReaction = {
  type: 'like' | 'smile' | 'love';
  emoji?: '👍' | '😊' | '❤️';
  profileImage?: string;
  userId: string;
};

export type SocialPostModel = {
  _id: string;
  userId: string;
  imageUrl: string;
  caption: string;
  category: string;
  createdAt: string;
  reactions: UserReaction[];
};

export interface SocialPost extends SocialPostModel {
  userData: {
    name: string;
    profileImage: string;
    plan: string;
    goldUntil?: string;
  };
}
