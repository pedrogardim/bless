import User from "../../modules/user/model";
import { User as IUser } from "@bless/types/user/type";

export const loginSignup = async (
  key: string,
  userData: IUser,
  jwtSign: (payload: Record<string, string>, options: Record<string, string>) => string,
) => {
  const now = new Date();

  const user = await User.findOneAndUpdate(
    { [key]: userData[key as keyof IUser] },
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
