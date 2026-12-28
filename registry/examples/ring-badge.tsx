import { RingBadge } from "@/components/og/ring-badge";
import type { ControlConfig } from "@/registry/lib/customizer-config";

export const ringBadgeDemoConfig: ControlConfig = {
  color: { default: "#facc15", label: "Color", type: "color" },
  label: { default: "Gold", label: "Label", type: "text" },
  size: {
    default: 220,
    label: "Size",
    max: 320,
    min: 120,
    step: 8,
    type: "number",
  },
};

export const RingBadgeDemo = ({
  color,
  label,
  size,
}: {
  color: string;
  label: string;
  size: number;
}) => (
  <div
    style={{
      alignItems: "center",
      backgroundColor: "#09090b",
      color: "#fafafa",
      display: "flex",
      flexDirection: "column",
      gap: "48px",
      height: "100%",
      justifyContent: "center",
      width: "100%",
    }}
  >
    <RingBadge color={color} label={label} size={size} />
    <RingBadge center={false} color="#e5e7eb" label="Silver" size={160} />
  </div>
);
