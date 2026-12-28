import type { ControlConfig } from "@/registry/lib/customizer-config";

export const countdownConfig: ControlConfig = {
  brand: { default: "ogimagecn", label: "Brand", type: "text" },
  caption: {
    default:
      "The next drop is almost here. Set your reminder and be first in line.",
    label: "Caption",
    type: "textarea",
  },
  date: { default: "Mar 14, 2027", label: "Launch date", type: "text" },
  days: {
    default: 42,
    label: "Days remaining",
    max: 999,
    min: 0,
    step: 1,
    type: "number",
  },
  logo: { default: "", label: "Logo", type: "image" },
};
