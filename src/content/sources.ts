import type { Source } from "./types";

const A = "2026-12-15";

/** Sources primaires vérifiées par la rédaction. */
export const S = {
  redditQ3: {
    title: "Reddit Reports Third Quarter 2026 Results",
    publisher: "Reddit Investor Relations",
    url: "https://investor.redditinc.com/news-events/news-releases/news-details/2026/Reddit-Reports-Third-Quarter-2026-Results/",
    date: "29 octobre 2026",
    accessed: A,
  },
  redditRules: {
    title: "Reddit Rules",
    publisher: "Reddit, Inc.",
    url: "https://redditinc.com/policies/reddit-rules",
    accessed: A,
  },
  modCode: {
    title: "Moderator Code of Conduct",
    publisher: "Reddit, Inc.",
    url: "https://redditinc.com/policies/moderator-code-of-conduct",
    date: "en vigueur depuis le 5 juin 2025",
    accessed: A,
  },
  userAgreement: {
    title: "User Agreement",
    publisher: "Reddit, Inc.",
    url: "https://redditinc.com/policies/user-agreement-july-1-2026",
    date: "en vigueur depuis le 1er juillet 2026",
    accessed: A,
  },
  spam: {
    title: "Spam",
    publisher: "Reddit Help",
    url: "https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam",
    date: "mise à jour du 30 octobre 2026",
    accessed: A,
  },
  spamCommunity: {
    title: "How do I keep spam out of my community?",
    publisher: "Reddit Help",
    url: "https://support.reddithelp.com/hc/en-us/articles/28012014962580-How-do-I-keep-spam-out-of-my-community",
    date: "mise à jour du 2 octobre 2026",
    accessed: A,
  },
  rulesHelp: {
    title: "What are Reddit's rules?",
    publisher: "Reddit Help",
    url: "https://support.reddithelp.com/hc/en-us/articles/360043503951-What-are-Reddit-s-rules",
    date: "mise à jour du 1er octobre 2026",
    accessed: A,
  },
  googleReddit: {
    title: "An expanded partnership with Reddit",
    publisher: "Google (The Keyword)",
    url: "https://blog.google/company-news/inside-google/company-announcements/expanded-reddit-partnership/",
    date: "22 février 2024",
    accessed: A,
  },
  redditGoogle: {
    title: "Expanding our Partnership with Google",
    publisher: "Reddit, Inc.",
    url: "https://redditinc.com/news/reddit-and-google-expand-partnership",
    date: "22 février 2024",
    accessed: A,
  },
  openaiReddit: {
    title: "OpenAI and Reddit Partnership",
    publisher: "OpenAI",
    url: "https://openai.com/index/openai-and-reddit-partnership/",
    date: "16 mai 2024",
    accessed: A,
  },
  redditOpenai: {
    title: "Reddit and OpenAI Build Partnership",
    publisher: "Reddit, Inc.",
    url: "https://redditinc.com/news/reddit-and-oai-partner",
    date: "16 mai 2024",
    accessed: A,
  },
  adsObjectives: {
    title: "Campaign Objectives",
    publisher: "Reddit Ads Help",
    url: "https://business.reddithelp.com/s/article/Ad-campaign-objectives",
    accessed: A,
  },
  adsBudgets: {
    title: "Budgets and Bidding",
    publisher: "Reddit Ads Help",
    url: "https://business.reddithelp.com/s/article/How-much-do-Reddit-Ads-cost",
    accessed: A,
  },
  adsGetStarted: {
    title: "Get Started",
    publisher: "Reddit Ads Help",
    url: "https://business.reddithelp.com/articles/Knowledge/get-started",
    accessed: A,
  },
  adsStandard: {
    title: "Standard Campaigns",
    publisher: "Reddit Ads Help",
    url: "https://business.reddithelp.com/articles/Knowledge/Set-up-a-Reddit-Ads-Campaign",
    accessed: A,
  },
  adsMax: {
    title: "Max Campaigns (Beta)",
    publisher: "Reddit Ads Help",
    url: "https://business.reddithelp.com/articles/Knowledge/max-campaigns",
    accessed: A,
  },
  skilfut: {
    title: "Skilfut — page d'accueil",
    publisher: "Skilfut",
    url: "https://skilfut.com/",
    accessed: A,
  },
  reddAgency: {
    title: "Redd Agency — page d'accueil",
    publisher: "Redd Agency",
    accessed: A,
  },
  netcord: {
    title: "Agence Reddit : GEO, Ads et communautés de marque",
    publisher: "Netcord",
    accessed: A,
  },
  netcordSubreddit: {
    title: "Création et animation de subreddit de marque",
    publisher: "Netcord",
    accessed: A,
  },
  foundation: {
    title: "Reddit Organic & Paid Marketing Agency for Brands",
    publisher: "Foundation Marketing",
    accessed: A,
  },
  recho: {
    title: "RECHO — Reddit Marketing Agency for Brands",
    publisher: "RECHO",
    accessed: A,
  },
  rechoAds: {
    title: "Reddit Advertising Agency & Reddit Ads Management",
    publisher: "RECHO",
    accessed: A,
  },
  interteam: {
    title: "Reddit Ads Agency",
    publisher: "InterTeam Marketing",
    accessed: A,
  },
} satisfies Record<string, Source>;

/** Sources complémentaires (aide Reddit, Google, annonces produit). */
export const S2 = {
  whatIsReddit: {
    title: "What is Reddit?",
    publisher: "Reddit Help",
    url: "https://support.reddithelp.com/hc/en-us/articles/204511479-What-is-Reddit",
    date: "mise à jour du 19 juillet 2024",
    accessed: A,
  },
  communities: {
    title: "What are communities or \"subreddits\"?",
    publisher: "Reddit Help",
    url: "https://support.reddithelp.com/hc/en-us/articles/204533569-What-are-communities-or-subreddits",
    date: "mise à jour du 5 octobre 2026",
    accessed: A,
  },
  karma: {
    title: "What is karma?",
    publisher: "Reddit Help",
    url: "https://support.reddithelp.com/hc/en-us/articles/204511829-What-is-karma",
    date: "mise à jour du 28 mars 2026",
    accessed: A,
  },
  createCommunity: {
    title: "How to create a community",
    publisher: "Reddit Help",
    url: "https://support.reddithelp.com/hc/en-us/articles/15484258409492-How-to-create-a-community",
    date: "mise à jour du 5 octobre 2026",
    accessed: A,
  },
  createCommunityFaq: {
    title: "How do I create a community?",
    publisher: "Reddit Help",
    url: "https://support.reddithelp.com/hc/en-us/articles/360043044012-How-do-I-create-a-community",
    date: "mise à jour du 5 octobre 2026",
    accessed: A,
  },
  googleAiGuide: {
    title: "Optimizing your website for generative AI features on Google Search",
    publisher: "Google Search Central",
    url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
    date: "page consultée dans sa version de décembre 2026",
    accessed: A,
  },
  redditAnswers: {
    title: "Introducing Reddit Answers",
    publisher: "Reddit, Inc.",
    url: "https://redditinc.com/news/introducing-reddit-answers",
    date: "9 décembre 2024, mise à jour du 26 mai 2026",
    accessed: A,
  },
  redditPro: {
    title: "Introducing the New Toolkit for Business Growth: Reddit Pro is Here",
    publisher: "Reddit, Inc.",
    url: "https://redditinc.com/news/introducing-the-new-toolkit-for-business-growth-reddit-pro-is-here",
    date: "8 mars 2024",
    accessed: A,
  },
  redditProPage: {
    title: "Reddit Pro",
    publisher: "Reddit for Business",
    url: "https://www.business.reddit.com/pro",
    accessed: A,
  },
} satisfies Record<string, Source>;
