const picsum = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const articleMeta = {
  category: "Field notes",
  title: "Three days on the Haute Route with a 28-litre pack",
  standfirst:
    "What we carried, what we left behind, and why going light changed how we moved through the mountains.",
  author: {
    name: "Maya Lindqvist",
    role: "Senior gear editor",
    avatar: picsum("sui-author-maya", 96, 96),
  },
  published: "Sep 28, 2026",
  readTime: "8 min read",
  tags: ["Hiking", "Ultralight", "Alps"],
  hero: picsum("sui-article-hero", 1600, 900),
  heroCaption: "Crossing the Pas de Chèvre at first light.",
};

export const articleToc = [
  { id: "planning", label: "Planning the route" },
  { id: "packing", label: "What went in the pack" },
  { id: "on-trail", label: "On the trail" },
  { id: "lessons", label: "Lessons learned" },
];

export const articleSections = [
  {
    id: "planning",
    title: "Planning the route",
    paragraphs: [
      "The classic Haute Route links Chamonix and Zermatt over roughly 200 kilometres. We had three days, so we picked the highest, most scenic stretch and planned each night around a staffed hut.",
      "Hut-to-hut travel changes everything about packing: no tent, no stove, no big food bag. The question becomes how little you can carry and still be safe above 3,000 metres.",
    ],
  },
  {
    id: "packing",
    title: "What went in the pack",
    paragraphs: [
      "A waterproof shell, a light fleece, a down vest and one spare base layer covered every forecast we saw. Everything else was water, snacks, a small first-aid kit and a headlamp.",
      "The roll-top on the Ridge 28L meant we never thought about rain covers. Side pockets held bottles and a map, so we rarely had to stop and open the main compartment.",
    ],
    image: {
      src: picsum("sui-article-pack", 1200, 675),
      caption: "Everything we carried for three days, laid out at the trailhead.",
    },
  },
  {
    id: "on-trail",
    title: "On the trail",
    paragraphs: [
      "Day two was the long one: eleven hours, two passes and a ladder section that made light packs feel like a genius decision. Heavier groups we met were visibly slower on the climbs.",
      "We ate most meals at the huts and only needed about 600 grams of trail food per person each day. That alone saved nearly two kilograms compared with our usual trips.",
    ],
    quote: "Going light isn't about suffering less. It's about noticing more.",
  },
  {
    id: "lessons",
    title: "Lessons learned",
    paragraphs: [
      "Next time we'd swap the fleece for a thinner grid layer and bring slightly warmer gloves. Mornings above 2,800 metres were colder than the forecast suggested.",
      "Mostly, though, we'd pack exactly the same. A small pack forces good decisions, and good decisions are what keep a mountain trip fun.",
    ],
  },
];

export const articleRelated = [
  { id: "r1", title: "Layering for alpine mornings", read: "5 min read", image: picsum("sui-related-1", 320, 320) },
  { id: "r2", title: "How we test waterproof packs", read: "7 min read", image: picsum("sui-related-2", 320, 320) },
  { id: "r3", title: "A beginner's guide to hut trips", read: "6 min read", image: picsum("sui-related-3", 320, 320) },
];
