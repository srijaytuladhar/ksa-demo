import type { Category, Concern } from "./types";

export const CATEGORIES: Category[] = [
  { slug: "cleansers", name: "Cleansers", description: "Foams, gels and micellar water to start clean." },
  { slug: "toners", name: "Toners", description: "Watery and milky layers that prep and hydrate." },
  { slug: "serums", name: "Serums", description: "Targeted care for tone, texture and hydration." },
  { slug: "moisturisers", name: "Moisturisers", description: "Gel creams to rich balms that hold moisture in." },
  { slug: "sunscreen", name: "Sunscreen", description: "Everyday protection, plain and tinted." },
  { slug: "eye-care", name: "Eye care", description: "Creams made for the thinner skin around your eyes." },
  { slug: "masks-treatments", name: "Masks & treatments", description: "Masks, pads and mists for the extra step." },
  { slug: "hair-care", name: "Hair care", description: "Repair masks, care sets and styling." },
  { slug: "makeup", name: "Makeup", description: "Base, blush, powder and setting sprays." },
];

export const CONCERNS: Concern[] = [
  { slug: "pigmentation", name: "Pigmentation", description: "For dark spots, post-acne marks and uneven tone." },
  { slug: "acne", name: "Acne", description: "For breakout-prone and congested skin." },
  { slug: "ageing", name: "Ageing", description: "For fine lines, firmness and dryness." },
  { slug: "eye-care", name: "Eye care", description: "For dark circles, puffiness and fine lines." },
  { slug: "hair", name: "Hair", description: "For dry, damaged or hard-to-style hair." },
];
