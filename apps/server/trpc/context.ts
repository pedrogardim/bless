import jwt from "jsonwebtoken";
const { verify } = jwt;

import { inferAsyncReturnType, TRPCError } from "@trpc/server";
import { CreateFastifyContextOptions } from "@trpc/server/adapters/fastify";
import { updateUserActivity } from "../modules/user/service";

export interface TokenPayload {
  userId: string;
  email: string;
  iat: number;
  exp: number;
}

const { JWT_SECRET } = process.env as Record<string, string>;

async function decodeAndVerifyJwtToken(token: string): Promise<TokenPayload> {
  const decoded = verify(token, JWT_SECRET);
  return decoded as TokenPayload;
}

export async function createContext({ req, res }: CreateFastifyContextOptions) {
  const locale = (req.headers["accept-language"] as string) ?? "en";

  if (req.headers.authorization) {
    try {
      const user = await decodeAndVerifyJwtToken(req.headers.authorization.split(" ")[1]);
      updateUserActivity(user.userId);
      return { req, res, user, locale };
    } catch (err) {
      throw new TRPCError({ message: "Unauthorized", code: "UNAUTHORIZED" });
    }
  }

  return { req, res, locale };
}

export type Context = inferAsyncReturnType<typeof createContext>;
