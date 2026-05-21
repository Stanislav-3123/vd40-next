export const i18n = {
  defaultLocale: "en",
  locales: ["en"],
} as const;
export type Locale = (typeof i18n)["locales"][number];

// We enumerate all dictionaries here for better linting and typescript support
// We also get the default import for cleaner types
export const dictionaries = {
  en: {
    layout: () =>
      import("@/content/i18n/en/_layout.json").then((m) => m.default),
    home: () =>
      import("@/content/i18n/en/home.json").then((m) => m.default),
  }
};
