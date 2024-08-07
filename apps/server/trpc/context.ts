import { verify } from "jsonwebtoken";
import { inferAsyncReturnType, TRPCError } from "@trpc/server";
import { CreateFastifyContextOptions } from "@trpc/server/adapters/fastify";

export interface User {
  email: string;
  role: "user" | "admin";
}

const { JWT_SECRET } = process.env as Record<string, string>;

async function decodeAndVerifyJwtToken(token: string): Promise<User> {
  const decoded = verify(token, JWT_SECRET);
  return decoded as User;
}

export async function createContext({ req, res }: CreateFastifyContextOptions) {
  if (req.headers.authorization) {
    try {
      const user = await decodeAndVerifyJwtToken(req.headers.authorization.split(" ")[1]);
      return { req, res, user };
    } catch (err) {
      throw new TRPCError({ message: "Unauthorized", code: "UNAUTHORIZED" });
    }
  }

  return { req, res };
}

export type Context = inferAsyncReturnType<typeof createContext>;
