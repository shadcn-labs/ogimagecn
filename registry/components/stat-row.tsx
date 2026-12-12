import type { CSSProperties } from "react";

export interface StatItem {
  /** Short caption displayed beneath the metric value. */
  label: string;
  /** Formatted metric value displayed prominently. */
  value: string;
}

export interface StatRowProps {
  /** List of label/value pairs to render across the row. */
  stats: StatItem[];
  /** Draws vertical 1px rules between columns when true. */
  divider?: boolean;
  /** Fixed number of columns to display; defaults to `stats.length`. */
  columns?: number;
  /** Text color for each stat value. */
  color?: string;
  /** Text color for each stat label. */
  labelColor?: string;
  /** Color of vertical dividers when `divider` is true. */
  dividerColor?: string;
  /** Optional inline style overrides for the outer container. */
  style?: CSSProperties;
}

/**
 * Horizontal row of key-value metrics with optional vertical dividers.
 * Uses Satori-safe flexbox layout with equal-width columns.
 */
export const StatRow = ({
  stats,
  divider = false,
  columns,
  color = "#fafafa",
  labelColor = "#a1a1aa",
  dividerColor = "rgba(250,250,250,0.14)",
  style,
}: StatRowProps) => {
  const visibleStats =
    typeof columns === "number" && columns > 0
      ? stats.slice(0, columns)
      : stats;

  return (
    <div
      style={{
        alignItems: "stretch",
        display: "flex",
        flexDirection: "row",
        width: "100%",
        ...style,
      }}
    >
      {visibleStats.map((stat, index) => (
        <div
          key={`${stat.label}-${index}`}
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            gap: "8px",
            justifyContent: "center",
            padding: "0px 24px",
            ...(index === 0 && { paddingLeft: "0px" }),
            ...(index === visibleStats.length - 1 && { paddingRight: "0px" }),
            ...(divider &&
              index > 0 && {
                borderLeft: `1px solid ${dividerColor}`,
              }),
          }}
        >
          <div
            style={{
              color,
              display: "flex",
              fontSize: "48px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {stat.value}
          </div>
          <div
            style={{
              color: labelColor,
              display: "flex",
              fontSize: "22px",
              fontWeight: 500,
              lineHeight: 1.2,
            }}
          >
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};
