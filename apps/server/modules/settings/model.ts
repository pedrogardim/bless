import { HydratedDocument, Schema, model } from "mongoose";
import { Settings } from "@bless/types/settings/type";

export type SettingsDocument = HydratedDocument<Settings>;

var settingsSchema = new Schema({
  plans: {
    free: {
      allowedDailySwipes: Number,
      swipesBetweenAds: Number,
    },
  },
});

export default model<Settings>("Settings", settingsSchema);
