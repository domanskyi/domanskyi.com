export const baseUrl = "https://valentyndomanskyi.com";
export const siteName = "Valentyn Domanskyi";
export const siteDescription =
  "Valentyn Domanskyi is a software engineer, learner and adventurer based in Krakow, Poland. Blog about development, travel and hiking.";
export const twitterHandle = "@_domanskyi";
export const sameAs = [
  "https://www.linkedin.com/in/v-domanskyi/",
  "https://github.com/domanskyi",
  "https://x.com/_domanskyi",
];

// Frontmatter uses "ua"; BCP 47 / schema.org want "uk".
export const toLangTag = (language?: string) =>
  !language || language === "en" ? "en" : language === "ua" ? "uk" : language;
export const toOgLocale = (language?: string) =>
  toLangTag(language) === "uk" ? "uk_UA" : "en_US";

export const ogImageUrl = (title: string) =>
  `/og?title=${encodeURIComponent(title)}`;
