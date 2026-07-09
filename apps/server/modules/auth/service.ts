import User from "../../modules/user/model";
import { LoginSignupUser } from "@bless/types/auth/schema";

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
