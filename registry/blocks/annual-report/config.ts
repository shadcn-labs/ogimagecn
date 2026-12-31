import type { ControlConfig } from "@/registry/lib/customizer-config";

export const annualReportConfig: ControlConfig = {
  stats: {
    default: [
      "120K+ images rendered",
      "99.98% uptime",
      "48 contributors",
      "3.2x growth",
    ],
    label: "Stats",
    type: "array",
  },
  summary: {
    default:
      "A year of shipping Open Graph images, reliable rendering, and growth with the community.",
    label: "Summary",
    type: "textarea",
  },
  title: {
    default: "The year Open Graph images got fast",
    label: "Title",
    type: "text",
  },
  year: { default: "2025", label: "Year", type: "text" },
};
