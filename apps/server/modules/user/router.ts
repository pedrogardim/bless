import { z } from "zod";
import { t, procedure } from "../../trpc/trpc";
import {
  getUsers,
  addUser,
  getUserById,
  getUserBy,
  getUserProfile,
  updateUser,
  updateUserEnergy,
  deleteUser,
  getRefererLink,
  getCurrentUser,
} from "./service";

import {
  getUserBySchema,
  getUserProfileSchema,
  getUserSchema,
  updateEnergySchema,
  updateUserSchema,
} from "./schema";

import { userSchema } from "@bless/types/user/schema";

export const userRouter = t.router({
  get: procedure.input(getUserSchema).query(({ input }) => getUsers(input)),
  add: procedure.input(userSchema).mutation(({ input }) => addUser(input)),
  getById: procedure.input(z.string()).query(({ input }) => getUserById(input)),
  getBy: procedure.input(getUserBySchema).query(({ input }) => getUserBy(input)),
  getProfile: procedure.input(getUserProfileSchema).query(({ input }) => getUserProfile(input)),
  update: procedure.input(updateUserSchema).mutation(({ input }) => updateUser(input)),
  updateEnergy: procedure
    .input(updateEnergySchema)
    .mutation(({ input }) => updateUserEnergy(input)),
  delete: procedure.input(z.string()).mutation(({ input, ctx }) => deleteUser(input)),
  getRefererLink: procedure.input(z.string()).query(({ input }) => getRefererLink(input)),
  getCurrent: procedure.query(({ ctx }) =>
    getCurrentUser(ctx.req.headers.authorization ?? "", ctx.req.server.jwt.decode),
  ),
});
