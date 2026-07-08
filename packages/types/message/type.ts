export type Message = {
  _id: string;
  conversationId: string;
  text: string;
  createdAt: Date;
  userId: string;
  sent: boolean;
  received: boolean;
  location: {
    latitude: number;
    longitude: number;
  };
  image: string;
  audio: string;
};
