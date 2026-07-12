import User from "../../modules/user/model";
import { LoginSignupUser } from "@bless/types/auth/schema";
import { sendOtpEmail } from "../email/service";
import redis from "../../utils/redis";
import { mockUser } from "@bless/types/user/mock";

const MOCK_USER_EMAIL = mockUser.email;
const MOCK_USER_OTP = "123456";

export const loginSignup = async (
  key: string,
  userData: LoginSignupUser,
  jwtSign: (payload: Record<string, string>, options: Record<string, string>) => string,
) => {
  const now = new Date();

  const user = await User.findOneAndUpdate(
    { [key]: userData[key as keyof LoginSignupUser] },
    {
      $set: { ...userData, lastLoginAt: now, lastActivityAt: now },
    },
    {
      new: true,
      upsert: true,
    },
  );

  const tokenPayload = {
    userId: user._id,
    email: user.email,
  };

  const jwtToken = jwtSign(tokenPayload, {
    expiresIn: "90 days",
  });

  return { user, jwtToken };
};

export const sendEmailOTP = async (email: string, locale?: string) => {
  const normalizedEmail = email.toLowerCase().trim();

  if (normalizedEmail === MOCK_USER_EMAIL) {
    return;
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const emailKey = `email_otp:${normalizedEmail}`;

  await sendOtpEmail(normalizedEmail, otp, locale);
  await redis.set(emailKey, otp, "EX", 60 * 5);
};

export const authWithEmailOTP = async (
  email: string,
  otp: string,
  jwtSign: (payload: Record<string, string>, options: Record<string, string>) => string,
) => {
  const normalizedEmail = email.toLowerCase().trim();

  if (normalizedEmail === MOCK_USER_EMAIL && otp === MOCK_USER_OTP) {
    return await loginSignup("email", { email: MOCK_USER_EMAIL }, jwtSign);
  }

  const emailKey = `email_otp:${normalizedEmail}`;
  const storedOtp = await redis.get(emailKey);

  if (storedOtp !== otp) {
    throw new Error("Invalid OTP");
  }
  await redis.del(emailKey);

  return await loginSignup("email", { email: normalizedEmail }, jwtSign);
};
