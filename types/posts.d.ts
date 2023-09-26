type UserReaction = {
  type: 'like' | 'smile' | 'love';
  emoji: '👍' | '😊' | '❤️';
  profileImage: string;
};

export type SocialPostModel = {
  userId: string;
  imageUrl: string;
  caption: string;
  category: string;
  createdAt: string;
  reactions: { [key: string]: UserReaction };
};

export interface SocialPost extends SocialPostModel {
  userData: {
    name: string;
    profileImage: string;
    plan: string;
    goldUntil?: string;
  };
}
