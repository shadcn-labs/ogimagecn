import type { CSSProperties } from "react";

export interface RingBadgeProps {
  /** The label shown inside the inner ring. */
  label: string;
  /**
   * Centers the label inside the inner ring. When `false`, the label is
   * left-aligned with a small inset.
   */
  center?: boolean;
  /** Diameter of the outer ring in pixels. */
  size?: number;
  /** Color used for both rings and the label. */
  color?: string;
  /** Additional style applied to the outer ring. */
  style?: CSSProperties;
}

/**
 * Award-style seal made of two concentric bordered rings with the label
 * centered inside. The outer ring has an explicit `width`/`height`, so its
 * diameter is fixed at `size` regardless of the parent's alignment.
 */
export const RingBadge = ({
  center = true,
  color = "#facc15",
  label,
  size = 200,
  style,
}: RingBadgeProps) => (
  <div
    style={{
      alignItems: "center",
      border: `4px solid ${color}`,
      borderRadius: "999px",
      display: "flex",
      height: size,
      justifyContent: "center",
      padding: Math.round(size * 0.08),
      width: size,
      ...style,
    }}
  >
    <div
      style={{
        alignItems: center ? "center" : "flex-start",
        border: `2px solid ${color}`,
        borderRadius: "999px",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: center ? "center" : "flex-start",
        padding: Math.round(size * 0.12),
        width: "100%",
      }}
    >
      <div
        style={{
          color,
          display: "flex",
          fontSize: Math.round(size * 0.14),
          fontWeight: 700,
          justifyContent: center ? "center" : "flex-start",
          letterSpacing: "0.04em",
          textAlign: center ? "center" : "left",
          textTransform: "uppercase",
          width: "100%",
        }}
      >
        {label}
      </div>
    </div>
  </div>
);
