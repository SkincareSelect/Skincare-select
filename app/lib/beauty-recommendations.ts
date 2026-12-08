import type { Product } from "@/app/lib/types";

const concernGroups = [
  {
    label: "acne and blemishes",
    terms: ["acne", "blemish", "blemishes", "pimple", "pimples", "breakout", "breakouts", "spots"],
  },
  {
    label: "dark spots and uneven tone",
    terms: ["dark spots", "hyperpigmentation", "uneven tone", "uneven skin tone", "pigmentation", "discoloration"],
  },
  {
    label: "dryness and dehydration",
    terms: ["dry", "dryness", "dehydrated", "dehydration", "moisture", "hydration", "hydrating"],
  },
  {
    label: "oiliness",
    terms: ["oily", "oiliness", "excess oil", "shine", "shiny"],
  },
  {
    label: "sensitive skin",
    terms: ["sensitive", "sensitivity", "irritation", "irritated", "soothing", "soothe", "calm", "calming"],
  },
  {
    label: "dullness and glow",
    terms: ["dull", "dullness", "glow", "glowing", "radiance", "brightening", "brighten"],
  },
  {
    label: "pores and texture",
    terms: ["pores", "pore", "blackheads", "blackhead", "texture", "rough", "exfoliation", "exfoliate"],
  },
  {
    label: "sun protection",
    terms: ["sun", "sunscreen", "spf", "uv", "sunburn", "sun protection"],
  },
  {
    label: "aging concerns",
    terms: ["aging", "ageing", "wrinkles", "fine lines", "mature", "firmness", "anti-aging", "anti-ageing"],
  },
  {
    label: "hair care",
    terms: ["hair", "scalp", "shampoo", "conditioner", "dry hair", "hair growth"],
  },
  {
    label: "beard and men's grooming",
    terms: ["beard", "shaving", "shave", "men's grooming", "mens grooming", "facial hair"],
  },
  {
    label: "fragrance",
    terms: ["perfume", "fragrance", "scent", "cologne", "smell"],
  },
  {
    label: "makeup and beauty tools",
    terms: ["makeup", "make-up", "cosmetics", "mascara", "brushes", "beauty tools"],
  },
  {
    label: "baby care",
    terms: ["baby", "infant", "newborn", "nappy", "diaper"],
  },
  {
    label: "body care",
    terms: ["body", "body lotion", "body wash", "stretch marks"],
  },
] as const;

const ignoredWords = new Set([
  "a", "about", "after", "am", "and", "are", "as", "at", "be", "because", "best", "by",
  "can", "for", "from", "get", "good", "have", "help", "i", "in", "is", "it", "looking",
  "me", "my", "need", "of", "on", "or", "please", "product", "products", "recommend",
  "something", "that", "the", "this", "to", "want", "what", "with", "you",
]);

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
}

function productText(product: Product) {
  return normalize([
    product.name,
    product.brand,
    product.category,
    product.subcategory,
    product.productType,
    product.description,
    product.shortDescription,
    ...(product.benefits ?? []),
    ...(product.tags ?? []),
    ...(product.suitableFor ?? []),
    ...(product.ingredients ?? []),
  ].filter(Boolean).join(" "));
}

export type BeautyRecommendation = {
  product: Product;
  score: number;
  reasons: string[];
};

export type BeautyProductGuidance = {
  frequency: string;
  directions: string | null;
  precautions: string[];
};

export function getBeautyProductGuidance(product: Product, skinType = ""): BeautyProductGuidance {
  const productDetails = normalize([
    product.name,
    product.category,
    product.subcategory,
    product.productType,
    product.description,
    ...(product.ingredients ?? []),
    ...(product.tags ?? []),
  ].filter(Boolean).join(" "));
  const directions = product.instructions?.trim() || null;
  const has = (...terms: string[]) => terms.some((term) => productDetails.includes(normalize(term)));
  const precautions = [
    "Check the full package ingredient list for known sensitivities and patch-test a small area before regular use.",
    "Stop use and rinse off if persistent irritation, swelling, or burning occurs; seek medical advice for a severe reaction.",
  ];

  if (product.category === "Baby Care") {
    precautions.push("Use only as directed on the package. Ask a paediatrician before use on a baby with a rash, eczema, or known sensitivities.");
  }
  if (product.category === "Fragrances" || has("makeup", "mascara", "cosmetic", "makeup brush")) {
    precautions.push("Avoid contact with eyes and broken or irritated skin.");
  }

  let frequency = "Follow the product package directions; the catalogue does not specify a use frequency.";
  if (has("sunscreen", "sun screen", "spf")) {
    frequency = "Use as directed on the package; reapply as directed during sun exposure, especially after swimming, sweating, or towelling.";
    precautions.push("Do not rely on this product's catalogue description as a substitute for its labelled sun-protection directions.");
  } else if (has("retinol", "retinal", "retinoid", "tretinoin")) {
    frequency = "If the package allows, start on 1–2 evenings per week and increase only as directed and tolerated.";
    precautions.push("If pregnant, trying to become pregnant, breastfeeding, or using prescription skin treatments, ask a healthcare professional before use.");
  } else if (has("bha", "aha", "salicylic acid", "glycolic acid", "lactic acid", "mandelic acid", "exfoliating", "exfoliant")) {
    frequency = "If the package allows, start once weekly in the evening; increase only as directed and if well tolerated.";
    precautions.push("Avoid using in the same routine with other exfoliating acids or retinoids unless a healthcare professional advises it; use sun protection during the day.");
  } else if (product.category === "Face Care" && has("cleanser", "face wash")) {
    frequency = "A general starting point is once daily; use up to twice daily only if the package allows and your skin tolerates it.";
  } else if (product.category === "Face Care" && has("moisturizer", "moisturiser", "cream")) {
    frequency = "A general starting point is once or twice daily as needed, unless the package gives different directions.";
  } else if (product.category === "Face Care" && has("serum", "ampoule", "essence")) {
    frequency = "A general starting point is once daily, unless the package gives different directions; introduce one new product at a time.";
  } else if (product.category === "Hair Care" || product.category === "Men's Grooming") {
    frequency = "Follow the product package directions; use only as often as directed.";
  }

  if (directions && /\b(?:once|twice|daily|weekly|every|as needed|whenever|morning|evening|night)\b/i.test(directions)) {
    frequency = "Follow the schedule in the catalogue directions above and confirm it against the product package.";
  }

  if (skinType === "Sensitive") {
    precautions.push("Since sensitive skin was selected, introduce this product on its own and stop if it causes discomfort.");
  }
  if (!directions) {
    precautions.push("No product-specific directions are listed in the catalogue; check the manufacturer's package before use.");
  }

  return { frequency, directions, precautions };
}

export function recommendBeautyProducts(description: string, products: Product[], limit = 6): BeautyRecommendation[] {
  const query = normalize(description);
  if (!query) return [];

  const requestedConcerns = concernGroups.filter((group) =>
    group.terms.some((term) => query.includes(normalize(term))),
  );
  const matchedTerms = query
    .split(" ")
    .filter((term) => term.length > 2 && !ignoredWords.has(term));

  return products
    .filter((product) => !product.hidden && product.stock > 0)
    .map((product) => {
      const text = productText(product);
      const strongText = normalize([
        product.name,
        product.category,
        product.subcategory,
        product.productType,
        ...(product.tags ?? []),
        ...(product.suitableFor ?? []),
      ].filter(Boolean).join(" "));
      const reasons = requestedConcerns
        .filter((group) => group.terms.some((term) => text.includes(normalize(term))))
        .map((group) => group.label);
      const concernScore = reasons.reduce((score, reason) => {
        const group = requestedConcerns.find((item) => item.label === reason);
        return score + (group?.terms.some((term) => strongText.includes(normalize(term))) ? 5 : 2);
      }, 0);
      const termScore = matchedTerms.reduce((score, term) => {
        if (strongText.includes(term)) return score + 3;
        if (text.includes(term)) return score + 1;
        return score;
      }, 0);

      return { product, score: concernScore + termScore, reasons };
    })
    .filter((recommendation) => recommendation.score > 0)
    .sort((left, right) => right.score - left.score || left.product.name.localeCompare(right.product.name))
    .slice(0, limit);
}
