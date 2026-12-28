import type { ControlConfig } from "@/registry/lib/customizer-config";

export const pressReleaseConfig: ControlConfig = {
  brand: { default: "ogimagecn", label: "Brand", type: "text" },
  contact: { default: "press@ogimagecn.com", label: "Contact", type: "text" },
  date: { default: "June 5, 2026", label: "Date", type: "text" },
  excerpt: {
    default:
      "A shadcn registry of social card components you can copy, paste, and ship.",
    label: "Excerpt",
    type: "textarea",
  },
  label: {
    default: "For immediate release",
    label: "Label",
    type: "text",
  },
  logo: { default: "", label: "Logo", type: "image" },
  title: {
    default: "ogimagecn raises the bar for social cards",
    label: "Title",
    type: "text",
  },
};
