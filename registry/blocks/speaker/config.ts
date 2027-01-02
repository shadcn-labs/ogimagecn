import type { ControlConfig } from "@/registry/lib/customizer-config";

export const speakerConfig: ControlConfig = {
  avatar: { default: "", label: "Avatar", type: "image" },
  event: { default: "ogimagecn Conf", label: "Event", type: "text" },
  label: { default: "Speaker", label: "Label", type: "text" },
  name: { default: "Ada Lovelace", label: "Name", type: "text" },
  role: { default: "Founder & Engineer", label: "Role", type: "text" },
  title: {
    default: "What a link preview says before anyone clicks",
    label: "Talk title",
    type: "textarea",
  },
};
