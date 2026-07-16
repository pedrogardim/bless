import { describe, it, beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import redis from "../../utils/redis";
import Message from "./model";
import { sendMessage, listMessagesByConversation } from "./service";

describe("Message Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
    if (redis.status !== "ready") {
      await redis.connect();
    }
    await redis.ping();
  });

  afterEach(async () => {
    await Message.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    redis.disconnect();
  });

  describe("sendMessage", () => {
    it.todo("should persist the message and update the match lastMessage");
    it.todo("should throw when the sender does not exist");
  });

  describe("listMessagesByConversation", () => {
    it.todo("should return messages for a conversation with default pagination");
    it.todo("should respect limit and skip when listing messages");
  });
});
