import { describe, it, expect, beforeAll, afterAll, beforeEach, vi, afterEach } from "vitest";
import mongoose from "mongoose";
import User from "../user/model";
import { loginSignup } from "./service";
import { mockUser } from "@bless/types/user/mock";

describe("Auth Service Integration Tests", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  beforeEach(async () => {
    await User.deleteMany({});
  });

  afterEach(async () => {
    vi.clearAllMocks();
  });

  describe("loginSignup()", () => {
    it("should successfully create a new user and login", async () => {
      const jwtSign = vi.fn().mockReturnValue("mock-jwt-token");

      const result = await loginSignup("email", mockUser, jwtSign);

      expect(result.user).toBeDefined();
      expect(result.user.email).toBe(mockUser.email);
      expect(result.jwtToken).toBe("mock-jwt-token");
      expect(jwtSign).toHaveBeenCalledWith(expect.objectContaining({ email: mockUser.email }), {
        expiresIn: "90 days",
      });

      const savedUser = await User.findOne({ email: mockUser.email });
      expect(savedUser).toBeDefined();
      expect(savedUser?.profile.firstName).toBe(mockUser.profile.firstName);
    });

    it("should successfully login an existing user", async () => {
      const jwtSign = vi.fn().mockReturnValue("mock-jwt-token");

      await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });

      const result = await loginSignup("email", mockUser, jwtSign);

      expect(result.user).toBeDefined();
      expect(result.user.email).toBe(mockUser.email);
      expect(result.jwtToken).toBe("mock-jwt-token");
      expect(jwtSign).toHaveBeenCalledWith(expect.objectContaining({ email: mockUser.email }), {
        expiresIn: "90 days",
      });
    });
  });
});
