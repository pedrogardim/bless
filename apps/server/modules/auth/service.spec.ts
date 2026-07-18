import { describe, it, expect, beforeAll, afterAll, beforeEach, vi, afterEach } from "vitest";
import mongoose from "mongoose";
import { getTestDbUri } from "../../test/mongodb";
import User from "../user/model";
import Otp from "./otp/model";
import { authWithEmailOTP, loginSignup, sendEmailOTP } from "./service";
import { mockUser } from "@bless/types/user/mock";
import { sendOtpEmail } from "../email/service";
import { faker } from "@faker-js/faker";

vi.mock("../email/service", () => ({
  sendOtpEmail: vi.fn(),
}));

describe("Auth Service Integration Tests", () => {
  beforeAll(async () => {
    await mongoose.connect(getTestDbUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  beforeEach(async () => {
    await User.deleteMany({});
    await Otp.deleteMany({});
  });

  afterEach(async () => {
    vi.clearAllMocks();
  });

  describe("loginSignup", () => {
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

      const result = await loginSignup("email", { email: mockUser.email }, jwtSign);

      expect(result.user).toBeDefined();
      expect(result.user.email).toBe(mockUser.email);
      expect(result.jwtToken).toBe("mock-jwt-token");
      expect(jwtSign).toHaveBeenCalledWith(expect.objectContaining({ email: mockUser.email }), {
        expiresIn: "90 days",
      });
    });
  });

  describe("sendEmailOTP", () => {
    it("should successfully send an OTP to the user", async () => {
      const email = faker.internet.email().toLowerCase();
      await sendEmailOTP(email, "en");
      expect(sendOtpEmail).toHaveBeenCalledWith(email, expect.any(String), "en");

      const otp = await Otp.findOne({ email });
      expect(otp).toBeDefined();
      expect(otp?.code).toBeTypeOf("string");
      expect(otp?.code).toHaveLength(6);
    });

    it("should allow mock user to bypass OTP", async () => {
      await sendEmailOTP(mockUser.email, "en");
      expect(sendOtpEmail).not.toHaveBeenCalled();
    });
  });
  describe("authWithEmailOTP", () => {
    it("should successfully authenticate the user", async () => {
      const jwtSign = vi.fn().mockReturnValue("mock-jwt-token");

      const email = faker.internet.email().toLowerCase();
      const code = faker.string.numeric(6);

      await Otp.create({ email, code });

      const result = await authWithEmailOTP(email, code, jwtSign);
      expect(result.user).toBeDefined();
      expect(result.user.email).toBe(email);
      expect(result.jwtToken).toBe("mock-jwt-token");
      expect(jwtSign).toHaveBeenCalledWith(expect.objectContaining({ email }), {
        expiresIn: "90 days",
      });
    });

    it("should throw an error if the OTP is incorrect", async () => {
      const jwtSign = vi.fn().mockReturnValue("mock-jwt-token");

      const email = faker.internet.email().toLowerCase();
      const code = faker.string.numeric(6);
      const incorrectCode = faker.string.numeric(6);

      await Otp.create({ email, code });

      await expect(authWithEmailOTP(email, incorrectCode, jwtSign)).rejects.toThrow("Invalid OTP");

      expect(jwtSign).not.toHaveBeenCalled();
    });

    it("should allow mock user to bypass OTP verification", async () => {
      const jwtSign = vi.fn().mockReturnValue("mock-jwt-token");

      const result = await authWithEmailOTP(mockUser.email, "123456", jwtSign);

      expect(result.user).toBeDefined();
      expect(result.user.email).toBe(mockUser.email);
      expect(result.jwtToken).toBe("mock-jwt-token");
      expect(jwtSign).toHaveBeenCalledWith(expect.objectContaining({ email: mockUser.email }), {
        expiresIn: "90 days",
      });
    });
  });
});
