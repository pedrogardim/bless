import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";

export const translations: Record<string, typeof en> = {
  es,
  en,
  pt
}

// TODO: Improve me, middleware to get the language from the request, bla bla bla
export const t = (language?: string) => (language && translations[language]) || translations.en;