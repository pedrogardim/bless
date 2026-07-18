import { z } from "zod";

export const sendMessageInput = z.object({
  conversationId: z.string(),
  text: z.string(),
  image: z.string().optional(),
  location: z.string().optional(),
  audio: z.string().optional(),
  receiverId: z.string(),
  title: z.string().optional(),
  createdAt: z.date(),
  senderId: z.string(),
});

export type SendMessageInput = z.infer<typeof sendMessageInput>;

export const listMessagesInput = z.object({
  conversationId: z.string(),
  limit: z.number().optional(),
  skip: z.number().optional(),
});

export type ListMessagesInput = z.infer<typeof listMessagesInput>;
