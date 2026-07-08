import { Context, TokenPayload } from "../trpc/context";

export const getUserIdFromCtx = (ctx: Context) => {
  const decoded = ctx.req.server.jwt.decode(ctx.req.headers.authorization ?? "") as unknown as TokenPayload;
  return decoded?.userId;
};