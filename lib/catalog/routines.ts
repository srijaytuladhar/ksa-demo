/**
 * Local routine rules: for each concern and step, products in order of preference, chosen
 * from their own descriptions. The first one in stock is suggested. Not medical advice.
 */
export const ROUTINE_STEPS = [
  { key: "cleanser", name: "Cleanse", note: "Start with clean skin." },
  { key: "toner", name: "Tone", note: "A light first layer of hydration." },
  { key: "serum", name: "Serum", note: "The targeted step." },
  { key: "moisturiser", name: "Moisturise", note: "Hold everything in." },
  { key: "sunscreen", name: "Sunscreen", note: "Mornings, always last." },
] as const;

export type RoutineStepKey = (typeof ROUTINE_STEPS)[number]["key"];

export const ROUTINE_CONCERNS = ["pigmentation", "acne", "ageing"] as const;

export type RoutineConcern = (typeof ROUTINE_CONCERNS)[number];

export const ROUTINE_RULES: Record<RoutineConcern, Record<RoutineStepKey, string[]>> = {
  pigmentation: {
    cleanser: ["skin1004-tone-brightening-cleansing-gel-foam", "la-roche-posay-mela-b3-gel-cleanser"],
    toner: ["anua-rice-70-glow-milky-toner", "im-from-rice-toner", "skin1004-tone-brightening-boosting-toner"],
    serum: ["beauty-of-joseon-glow-deep-serum", "anua-niacinamide-txa-dark-spot-serum", "purito-txa-niacinamide-serum", "la-roche-posay-mela-b3-dark-spot-serum"],
    moisturiser: ["skin1004-tone-brightening-capsule-cream", "beauty-of-joseon-dynasty-cream"],
    sunscreen: ["skin1004-tone-brightening-tone-up-sunscreen", "beauty-of-joseon-relief-sun-rice-probiotics", "round-lab-birch-juice-tone-up-sunscreen"],
  },
  acne: {
    cleanser: ["cosrx-salicylic-acid-daily-gentle-cleanser", "cosrx-low-ph-good-morning-gel-cleanser", "anua-heartleaf-quercetinol-cleansing-foam"],
    toner: ["round-lab-1025-dokdo-toner", "skin1004-tone-brightening-boosting-toner", "beauty-of-joseon-replenishing-rice-milk"],
    serum: ["anua-azelaic-acid-redness-serum", "la-roche-posay-effaclar-serum", "purito-txa-niacinamide-serum"],
    moisturiser: ["purito-oat-in-calming-gel-cream", "clinique-dramatically-different-moisturizing-gel"],
    sunscreen: ["la-roche-posay-anthelios-oil-control-fluid", "la-roche-posay-anthelios-invisible-fluid", "beauty-of-joseon-relief-sun-aqua-fresh"],
  },
  ageing: {
    cleanser: ["skin1004-centella-ampoule-foam", "cosrx-low-ph-good-morning-gel-cleanser"],
    toner: ["anua-rice-70-glow-milky-toner", "numbuzin-no9-nad-pdrn-glow-toner"],
    serum: ["celimax-vita-a-retinol-shot-serum", "la-roche-posay-hyalu-b5-serum", "medicube-pdrn-pink-peptide-serum"],
    moisturiser: ["beauty-of-joseon-dynasty-cream", "dr-althea-147-barrier-cream", "la-roche-posay-cicaplast-baume-b5"],
    sunscreen: ["beauty-of-joseon-relief-sun-rice-probiotics", "skin1004-hyalu-cica-water-fit-sun-serum", "la-roche-posay-anthelios-invisible-fluid"],
  },
};
