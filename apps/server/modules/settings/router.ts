import { procedure, t } from "../../trpc/trpc";

import { getSettings, updateSettings } from "./service";
import { updateSettingsInput } from "@bless/types/settings/schema";

export const settingsRouter = t.router({
  get: procedure.query(getSettings),
  update: procedure.input(updateSettingsInput).mutation(({ input }) => updateSettings(input)),
});
