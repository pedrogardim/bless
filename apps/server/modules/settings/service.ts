import Settings from "./model";
import { Settings as SettingsType } from "@bless/types/settings/type";

export const getSettings = async () => {
  const settings = await Settings.findOne();
  return settings;
};

export const updateSettings = async (newSettings: Omit<SettingsType, "_id">) => {
  const settings = await Settings.findOneAndUpdate({}, newSettings);
  return settings;
};
