import type { ControlConfig } from "@/registry/lib/customizer-config";

export const panelConfig: ControlConfig = {
  brand: { default: "ogimagecn", label: "Brand", type: "text" },
  images: {
    default: [
      "https://picsum.photos/id/1005/400/400",
      "https://picsum.photos/id/1011/400/400",
      "https://picsum.photos/id/1012/400/400",
    ],
    label: "Avatars",
    type: "array",
  },
  label: { default: "Panel Discussion", label: "Label", type: "text" },
  names: {
    default: ["Ada Lovelace", "Grace Hopper", "Alan Turing"],
    label: "Panelists",
    type: "array",
  },
  title: {
    default: "The future of open source design",
    label: "Title",
    type: "text",
  },
};
