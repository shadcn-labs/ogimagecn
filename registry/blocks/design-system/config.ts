import type { ControlConfig } from "@/registry/lib/customizer-config";

export const designSystemConfig: ControlConfig = {
  brand: { default: "ogimagecn", label: "Brand", type: "text" },
  colors: {
    default: ["#fafafa", "#a1a1aa", "#6366f1", "#22d3ee", "#34d399"],
    label: "Colors",
    type: "array",
  },
  description: {
    default: "Tokens, components, and patterns for every surface.",
    label: "Description",
    type: "textarea",
  },
  logo: { default: "", label: "Logo", type: "image" },
  title: { default: "Design System", label: "Title", type: "text" },
  version: { default: "v2.0", label: "Version", type: "text" },
};
