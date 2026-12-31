import type { ControlConfig } from "@/registry/lib/customizer-config";

export const giftGuideConfig: ControlConfig = {
  eyebrow: { default: "Gift Guide", label: "Eyebrow", type: "text" },
  gifts: {
    default: [
      "Noise-cancelling headphones",
      "Pour-over coffee set",
      "Merino wool throw",
    ],
    label: "Gifts",
    type: "array",
  },
  priceRange: { default: "$25 – $250", label: "Price Range", type: "text" },
  title: {
    default: "Gifts they will actually use",
    label: "Title",
    type: "text",
  },
};
