import type { ControlConfig } from "@/registry/lib/customizer-config";

export const yearInReviewConfig: ControlConfig = {
  brand: { default: "ogimagecn", label: "Brand", type: "text" },
  label: { default: "Year in review", label: "Label", type: "text" },
  label1: {
    default: "Components shipped",
    label: "Stat 1 label",
    type: "text",
  },
  label2: { default: "Installs", label: "Stat 2 label", type: "text" },
  label3: { default: "Contributors", label: "Stat 3 label", type: "text" },
  logo: { default: "", label: "Logo", type: "image" },
  value1: { default: "48", label: "Stat 1 value", type: "text" },
  value2: { default: "12k", label: "Stat 2 value", type: "text" },
  value3: { default: "25", label: "Stat 3 value", type: "text" },
  year: { default: "2025", label: "Year", type: "text" },
};
