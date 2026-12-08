const picsum = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const landingHero = {
  eyebrow: "New season · Autumn 2026",
  title: "Gear built for the long way round",
  description:
    "Weather-proof packs, layers and camp kit designed in the mountains and tested on real trails — not in a lab.",
  primaryCta: "Shop the collection",
  secondaryCta: "Watch the film",
  image: picsum("sui-hero-mountains", 1920, 1080),
};

export const landingBanner = {
  title: "Free shipping & 60-day returns",
  description: "On every order over $75. Members also get early access to limited drops.",
  cta: "Join for free",
};

export interface LandingProduct {
  id: string;
  name: string;
  category: string;
  price: string;
  badge?: { label: string; tone: "primary" | "success" | "warning" };
  image: string;
}

const products: Omit<LandingProduct, "image">[] = [
  { id: "p1", name: "Ridge 28L Daypack", category: "Packs", price: "$129", badge: { label: "New", tone: "primary" } },
  { id: "p2", name: "Summit Shell Jacket", category: "Outerwear", price: "$249" },
  { id: "p3", name: "Trailhead Fleece", category: "Mid-layers", price: "$89" },
  { id: "p4", name: "Basecamp 2P Tent", category: "Camp", price: "$399", badge: { label: "Best seller", tone: "success" } },
  { id: "p5", name: "Cinder Camp Stove", category: "Camp", price: "$74" },
  { id: "p6", name: "Drift Down Vest", category: "Mid-layers", price: "$139" },
  { id: "p7", name: "Pathfinder Hiking Boot", category: "Footwear", price: "$189", badge: { label: "Low stock", tone: "warning" } },
  { id: "p8", name: "Canyon Water Bottle", category: "Accessories", price: "$32" },
];

export const landingProducts: LandingProduct[] = products.map((p) => ({
  ...p,
  image: picsum(`sui-${p.id}`, 800, 450),
}));

export const landingProductIntro = {
  eyebrow: "Introducing",
  title: "Ridge 28L — one pack, every trail",
  description:
    "A roll-top daypack with a welded, fully waterproof body, a ventilated back panel and quick-access side pockets. Recycled 420D ripstop keeps it light at just 890g.",
  highlights: ["100% waterproof roll-top", "Ventilated back panel", "Made from recycled fabric"],
  cta: "Discover Ridge 28L",
  image: picsum("sui-ridge-28l", 1600, 900),
};
