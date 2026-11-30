// app/data/products.ts
export type Category = "Sneakers" | "Audio" | "Wearables" | "Gadgets";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: Category;
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4ea8de",
    description:
      "Rugged trail shoes with deep directional lugs and reinforced toe protection.",
    specs: ["Deep lug outsole", "Water-resistant upper", "Rock plate", "All-terrain grip"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#c77dff",
    description:
      "Portable Bluetooth speaker delivering punchy 360-degree sound in a compact shell.",
    specs: ["360° sound", "12h playtime", "Bluetooth 5.3", "Lanyard loop"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#2ec4b6",
    description:
      "Multi-sport smartwatch with GPS, heart-rate monitoring, and multi-day battery life.",
    specs: ["Built-in GPS", "HR & sleep tracking", "5 ATM water rating", "7-day battery"],
  },
  {
    id: "focus-band",
    name: "Focus Band",
    tagline: "A minimalist fitness tracker.",
    price: 69,
    category: "Wearables",
    emoji: "📿",
    accent: "#52b788",
    description:
      "Featherweight wrist band focused on daily movement, recovery, and distraction-free alerts.",
    specs: ["18g lightweight", "10-day battery", "Swim-safe", "Haptic alarms"],
  },
  {
    id: "power-brick",
    name: "Power Brick",
    tagline: "A fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#f4a261",
    description:
      "Compact GaN wall charger with dual USB-C ports and foldable prongs for travel.",
    specs: ["65W GaN output", "Dual USB-C", "Foldable prongs", "Overcharge protection"],
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    tagline: "A tiny action camera for any adventure.",
    price: 119,
    category: "Gadgets",
    emoji: "📷",
    accent: "#e76f51",
    description:
      "Pocket-sized clip camera for POV shots, quick vlogs, and hands-free capture.",
    specs: ["4K video support", "Magnetic clip mount", "Electronic stabilization", "USB-C transfer"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}