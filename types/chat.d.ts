export type Message = {
  _id?: string;
  userId: string;
  createdAt: Date;
  text: string;
  conversationId: string;
};

export type ChatItem = {
  _id: string;
  lastMessage: Message;
  userData: {
    _id: string;
    name: string;
    profileImage: string;
    isOnline: boolean;
  };
};
