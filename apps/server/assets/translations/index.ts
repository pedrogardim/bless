import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";

export const translations: Record<string, typeof en> = {
  es,
  en,
  pt,
};

export const t = (language?: string) => {
  const locale = language?.split(/[-_]/)[0]?.toLowerCase();
  return (locale && translations[locale]) || translations.en;
};