import type { ControlConfig } from "@/registry/lib/customizer-config";

export const websiteTemplateConfig: ControlConfig = {
  description: {
    default: "A minimal starter for SaaS landing pages, docs, and blogs.",
    label: "Description",
    type: "textarea",
  },
  name: { default: "Nimbus Starter", label: "Template Name", type: "text" },
  stack: {
    default: ["Next.js", "TypeScript", "Tailwind CSS"],
    label: "Stack",
    type: "array",
  },
  url: {
    default: "nimbus-starter.vercel.app",
    label: "URL",
    type: "text",
  },
};
