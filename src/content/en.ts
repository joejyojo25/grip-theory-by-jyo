import type { FilterKey } from "../types";

export interface SiteCopy {
  nav: [string, string, string];
  eyebrow: string;
  title: string;
  intro: string;
  cta: string;
  switchLabel: string;
  imageAlt: string;
  imageNote: string;
  journalKicker: string;
  journalTitle: string;
  journalIntro: string;
  filters: Record<FilterKey, string>;
  readTime: string;
  themesKicker: string;
  themesTitle: string;
  themesIntro: string;
  themes: Array<[string, string, string]>;
  quote: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutBody: string;
  aboutNote: string;
  safety: string;
  footerLine: string;
  photoCredit: string;
  privacy: string;
  empty: string;
  article: {
    back: string;
    agencyText: string;
    readMore: string;
    toc: string;
    faq: string;
    related: string;
    authorKicker: string;
    share: string;
  };
  newsletter: {
    kicker: string;
    title: string;
    body: string;
    placeholder: string;
    button: string;
    success: string;
    error: string;
  };
}

export const en: SiteCopy = {
  nav: ["Journal", "Themes", "About"],
  eyebrow: "CLIMBING · FRANCE · FIELD NOTES",
  title: "Find your next line.",
  intro:
    "Stories, practical guides and gear notes for climbers who would rather be outside.",
  cta: "Explore the journal",
  switchLabel: "Lire en français",
  imageAlt: "A climber moving across a sunlit rock face",
  imageNote: "01 - MOVE WITH INTENT",
  journalKicker: "FROM THE FIELD",
  journalTitle: "Climbing France, one story at a time.",
  journalIntro:
    "Routes, lessons, gear discoveries and climbing days from Jyo's fieldwork in France.",
  filters: { all: "All", places: "Places", practice: "Practice", gear: "Gear" },
  readTime: "MIN READ",
  themesKicker: "THE WHOLE WALL",
  themesTitle: "Anything and everything climbing.",
  themesIntro:
    "The journal is built to move between disciplines, destinations and the small details that make a session memorable.",
  themes: [
    ["01", "Crags & trips", "French cliffs, forest blocs and road-trip notes."],
    ["02", "Technique & training", "Movement ideas to test on the wall and outside."],
    ["03", "Gear notes", "Practical observations from real climbing days."],
    ["04", "Climbing culture", "People, rituals and stories from the community."],
  ],
  quote: "The best beta still leaves room for your own discovery.",
  aboutKicker: "ABOUT THE PROJECT",
  aboutTitle: "A climbing journal built by curiosity.",
  aboutBody:
    "Grip Theory by Jyo starts with a favourite hobby and a simple idea: collect useful, honest and inspiring climbing content in one place. From a new crag in France to the piece of gear that quietly improves a day out, every subject has a place here.",
  aboutNote: "New stories will be added as the project grows.",
  safety:
    "Climbing involves risk. Conditions and access rules change-check local information, use appropriate equipment and climb within your experience.",
  footerLine: "Climb curious. Leave the rock better.",
  photoCredit: "Stock photography via Unsplash",
  privacy: "Privacy policy",
  empty: "More stories are being chalked up for this theme.",
  article: {
    back: "Back to the journal",
    agencyText: "Words & fieldwork by Jyo",
    readMore: "Read the story",
    toc: "On this page",
    faq: "Common questions",
    related: "Keep reading",
    authorKicker: "ABOUT THE WRITER",
    share: "Share",
  },
  newsletter: {
    kicker: "FIELD LETTER",
    title: "A quiet letter from the rock.",
    body: "Field notes, new routes and gear finds, sent occasionally. No noise - unsubscribe any time.",
    placeholder: "you@example.com",
    button: "Subscribe",
    success: "Thanks - the next letter is on its way.",
    error: "Something went wrong. Please try again.",
  },
};
