import type { Category, FilterKey, Post } from "../types";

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
  };
}

export const posts: Post[] = [
  {
    slug: "first-weekend-fontainebleau",
    category: "places",
    tag: "BOULDERING · FONTAINEBLEAU",
    title: "Your first weekend in Fontainebleau",
    body: "A simple field plan for choosing a circuit, packing the pads and respecting the sandstone.",
    time: "6",
    date: "2026-03-14",
    image:
      "https://images.unsplash.com/photo-1601024445121-e5b82f020549?auto=format&fit=crop&w=1100&q=84",
    alt: "Climber working a boulder problem in a forest",
    sections: [
      {
        heading: "Choose a circuit, not a crag",
        paragraphs: [
          "Fontainebleau is as much an exercise in planning as it is in power. The boulders sit in a vast forest, and without a clear circuit in mind you can burn your morning walking between peaks. Start with an easy yellow or blue circuit and read the map the night before.",
          "A circuit grades the landings as much as the problems. On softer circuits you will mostly stay low, which means a single pad and a spotter go a long way. Save the highball trails for a day when your hands feel fresh.",
        ],
      },
      {
        heading: "Pack the pads, and the rest later",
        paragraphs: [
          "Two crash pads is a comfortable minimum for most of the forest. Add a small brush for the sandstone, a towel for wet rock after rain and a bag that lets you carry it all without turning the approach into a separate workout.",
          "The sand beneath the boulders is forgiving, but it drifts after heavy rain. Blow the landing zone clear and test the edge on every problem before committing to the top.",
        ],
      },
      {
        heading: "Respect the rock",
        paragraphs: [
          "Fontainebleau's sandstone is famously grippy and famously fragile. Chalk with your hands, brush the holds you use and keep the forest clean. Access depends on every visitor following the same quiet rules.",
          "The best sessions here end with sore forearms, clean landings and a feeling that you have only scratched the surface of one of Europe's great playgrounds.",
        ],
      },
    ],
  },
  {
    slug: "verdon-think-bigger-than-the-climb",
    category: "practice",
    tag: "ROUTE NOTES · VERDON",
    title: "Verdon: think bigger than the climb",
    body: "Exposure, approaches, water and the way back down—the details that shape a good day above the gorge.",
    time: "8",
    date: "2026-04-02",
    image:
      "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&w=1100&q=84",
    alt: "Climber high on a rugged mountain wall",
    sections: [
      {
        heading: "The approach is part of the route",
        paragraphs: [
          "Verdon is not a quick stop-and-climb crag. The gorge walls are huge and the good routes sit high above the turquoise water, which means a committed descent, a rope length of exposed walking and a swim- or scramble-out that deserves as much planning as the pitch itself.",
          "Scope your descent in daylight. The difference between a clean rabberne out and a forced swim can be an hour of route-finding once the sun drops behind the canyon rim.",
        ],
      },
      {
        heading: "Water, heat and the way back down",
        paragraphs: [
          "Fill at the top and ration carefully. Summer approaches in the gorge are dry and hot, and the exposure sharpens everything. A buff soaked in the river can save a long afternoon.",
          "When you finish, the escape is not the car park but the top of the rim. Keep a second rope or a plan to traverse, and never leave the belay without agreeing where and how you will get back up.",
        ],
      },
      {
        heading: "Think in whole days, not single pitches",
        paragraphs: [
          "The routes here punish short-sighted planning. Weather, water, approach and escape all belong in the same mental model as the grade. Treat them as part of one continuous problem and Verdon rewards you with some of the finest multi-pitch in Europe.",
          "Walk out tired but smiling, and take the time to sit above the gorge. That view is the real summit.",
        ],
      },
    ],
  },
  {
    slug: "limestone-above-the-mediterranean",
    category: "gear",
    tag: "PACKING LIST · CALANQUES",
    title: "Limestone above the Mediterranean",
    body: "What earns a place in the pack when sun, sharp rock and a long approach are all part of the route.",
    time: "5",
    date: "2026-04-20",
    image:
      "https://images.unsplash.com/photo-1508287459906-37445322fdf6?auto=format&fit=crop&w=1100&q=84",
    alt: "Rock climber on a steep outdoor route",
    sections: [
      {
        heading: "Sun and sharp limestone set the rules",
        paragraphs: [
          "The Calanques mix Mediterranean heat, abrasive limestone and long, exposed approaches. Gear needs to earn its place: every extra gram is paid for twice, once on the trail and once on the wall.",
          "A light helmet, a couple of quickdraws per bolt and a thin rope keep the bulk down. Leave the trad rack at home unless a route specifically calls for it.",
        ],
      },
      {
        heading: "Approach-friendly packing",
        paragraphs: [
          "Take water in a soft flasks that compress as you drink, a compact bivvy or belay jacket for the shade, and food that does not crush. A phone and a paper topo in a dry bag survive both the sea spray and the sweat.",
          "Sticky-rubber approach or trail shoes get you there safely; swap to climbing shoes only at the wall to spare your toes on the descent.",
        ],
      },
      {
        heading: "The kit that quietly saves the day",
        paragraphs: [
          "The small items earn their weight: tape for sharp edges, sun cream, a windproof layer and a first-aid bit big enough for a scrape. On limestone, a chain brush keeps the holds honest.",
          "When the approach is the hardest part of the route, good choices in the pack turn a long day into a memorable one.",
        ],
      },
    ],
  },
];

export const en: SiteCopy = {
  nav: ["Journal", "Themes", "About"],
  eyebrow: "CLIMBING · FRANCE · FIELD NOTES",
  title: "Find your next line.",
  intro:
    "Stories, practical guides and gear notes for climbers who would rather be outside.",
  cta: "Explore the journal",
  switchLabel: "Lire en français",
  imageAlt: "A climber moving across a sunlit rock face",
  imageNote: "01 — MOVE WITH INTENT",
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
    "Climbing involves risk. Conditions and access rules change—check local information, use appropriate equipment and climb within your experience.",
  footerLine: "Climb curious. Leave the rock better.",
  photoCredit: "Stock photography via Unsplash",
  privacy: "Privacy policy",
  empty: "More stories are being chalked up for this theme.",
  article: {
    back: "Back to the journal",
    agencyText: "Words & fieldwork by Jyo",
    readMore: "Read the story",
  },
};

const categoryLabels: Record<Category, string> = {
  places: "Places",
  practice: "Practice",
  gear: "Gear",
};

export { categoryLabels };
