import User from "../user/model";
import { mockUser } from "@bless/types/user/mock";

export const createDemoUser = async () => {
  await User.findOneAndUpdate({ email: mockUser.email }, mockUser, { upsert: true });
};
