import { t, procedure } from "../../trpc/trpc";
import { getRecommendations } from "./service";

export const recommendationsRouter = t.router({
  getForUser: procedure.query(({ ctx }) => getRecommendations(ctx.user.userId)),
});
