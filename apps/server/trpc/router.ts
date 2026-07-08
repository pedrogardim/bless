import { t } from "./trpc";
import { userRouter } from "../modules/user/router";
import { recommendationsRouter } from "../modules/recommendation/router";
import { relationRouter } from "../modules/relation/router";
import { storageRouter } from "../modules/storage/router";
import { authRouter } from "../modules/auth/router";
import { matchRouter } from "../modules/match/router";
import { messageRouter } from "../modules/message/router";
import { settingsRouter } from "../modules/settings/router";
import { reportRouter } from "../modules/report/router";
import { rewardRouter } from "../modules/reward/router";

export const appRouter = t.router({
  auth: authRouter,
  user: userRouter,
  recommendations: recommendationsRouter,
  relation: relationRouter,
  storage: storageRouter,
  match: matchRouter,
  message: messageRouter,
  settings: settingsRouter,
  report: reportRouter,
  reward: rewardRouter,
});

export type AppRouter = typeof appRouter;
