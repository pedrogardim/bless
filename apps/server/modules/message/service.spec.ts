import { describe, it, beforeAll, afterAll, afterEach, expect } from "vitest";
import mongoose from "mongoose";
import Message from "./model";
import Match from "../match/model";
import User from "../user/model";
import { sendMessage, listMessagesByConversation } from "./service";
import { faker } from "@faker-js/faker";

describe("Message Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
  });

  afterEach(async () => {
    await Message.deleteMany({});
    await Match.deleteMany({});
    await User.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  describe("sendMessage", () => {
    it("should persist the message and update the match lastMessage", async () => {
      const user1 = await User.create({});
      const user2 = await User.create({});

      const match = await Match.create({
        match: [user1._id, user2._id],
        lastMessage: null,
      });

      const message = await sendMessage({
        conversationId: match._id.toString(),
        senderId: user1._id.toString(),
        receiverId: user2._id.toString(),
        text: "Hello, how are you?",
        createdAt: new Date(),
        title: "Hello",
      });

      const updatedMatch = await Match.findById(match._id);
      expect(updatedMatch).toBeDefined();
      expect(updatedMatch?.lastMessage).toBeDefined();
      expect(updatedMatch?.lastMessage?.text).toBe(message.text);
      expect(updatedMatch?.lastMessage?.userId.toString()).toBe(user1._id.toString());
      expect(updatedMatch!.lastMessage!.createdAt.toISOString()).toBe(
        message.createdAt.toISOString(),
      );

      const retrievedMessage = await Message.findById(message._id);
      expect(retrievedMessage).toBeDefined();
      expect(retrievedMessage?.text).toBe(message.text);
      expect(retrievedMessage?.userId.toString()).toBe(user1._id.toString());
      expect(retrievedMessage!.createdAt.toISOString()).toBe(message.createdAt.toISOString());
    });

    it("should throw when the sender does not exist", async () => {
      await expect(
        sendMessage({
          conversationId: new mongoose.Types.ObjectId().toString(),
          senderId: new mongoose.Types.ObjectId().toString(),
          receiverId: new mongoose.Types.ObjectId().toString(),
          text: "Hello, how are you?",
          createdAt: new Date(),
        }),
      ).rejects.toThrow("Sender not found");
    });
  });

  describe("listMessagesByConversation", () => {
    it("should return messages for a conversation with default pagination", async () => {
      const user1 = await User.create({});
      const user2 = await User.create({});

      const match = await Match.create({
        match: [user1._id, user2._id],
        lastMessage: null,
      });

      const messageData = Array.from({ length: 50 }, () => ({
        conversationId: match._id.toString(),
        text: faker.lorem.sentence(),
        createdAt: new Date(),
        userId: user1._id,
      }));

      await Message.insertMany(messageData);

      const messages = await listMessagesByConversation(match._id.toString());
      expect(messages).toBeDefined();
      expect(messages.messages.length).toBe(20);
      expect(messages.messageCount).toBe(50);

      const lastMessage = messages.messages[messages.messages.length - 1];
      expect(lastMessage).toBeDefined();
      expect(lastMessage.userId.toString()).toBe(user1._id.toString());
      expect(lastMessage.text).toBeTypeOf("string");
      expect(lastMessage.createdAt).toBeInstanceOf(Date);
    });

    it("should respect limit and skip when listing messages", async () => {
      const user1 = await User.create({});
      const user2 = await User.create({});

      const match = await Match.create({
        match: [user1._id, user2._id],
        lastMessage: null,
      });

      const messageData = Array.from({ length: 50 }, () => ({
        conversationId: match._id.toString(),
        text: faker.lorem.sentence(),
        createdAt: new Date(),
        userId: user1._id,
      }));

      await Message.insertMany(messageData);

      // Limit 10
      const messages = await listMessagesByConversation(match._id.toString(), 10, 10);
      expect(messages).toBeDefined();
      expect(messages.messages.length).toBe(10);
      expect(messages.messageCount).toBe(50);

      // Skip to the last 5 messages
      const messages2 = await listMessagesByConversation(match._id.toString(), 10, 45);
      expect(messages2).toBeDefined();
      expect(messages2.messages.length).toBe(5);
      expect(messages2.messageCount).toBe(50);
    });
  });
});
