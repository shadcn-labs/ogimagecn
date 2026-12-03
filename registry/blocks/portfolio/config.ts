import type { ControlConfig } from "@/registry/lib/customizer-config";

export const portfolioConfig: ControlConfig = {
  brand: { default: "ogimagecn", label: "Brand", type: "text" },
  description: {
    default: "A booking platform that cut check-in time in half for 40+ cafés.",
    label: "Description",
    type: "textarea",
  },
  image: { default: "", label: "Image", type: "image" },
  meta: { default: "Case study · 2026", label: "Meta", type: "text" },
  roles: {
    default: ["Product Design", "Frontend", "Branding"],
    label: "Roles",
    type: "array",
  },
  title: { default: "Rebuilding Brewline", label: "Title", type: "text" },
};
