export type Match = {
  match: [string, string];
  createdAt: Date;
  lastMessage: {
    text: string;
    userId: string;
    createdAt: Date;
  };
  deleted: Boolean;
  isInstant: Boolean;
};
