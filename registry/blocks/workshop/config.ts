import type { ControlConfig } from "@/registry/lib/customizer-config";

export const workshopConfig: ControlConfig = {
  brand: { default: "ogimagecn", label: "Brand", type: "text" },
  date: { default: "Sat, Jun 14 · 10:00 AM PT", label: "Date", type: "text" },
  level: { default: "Beginner", label: "Level", type: "text" },
  logo: { default: "", label: "Logo", type: "image" },
  seats: { default: "8 seats left", label: "Seats", type: "text" },
  title: {
    default: "Hands-on workshop: OG images from scratch",
    label: "Title",
    type: "text",
  },
};
