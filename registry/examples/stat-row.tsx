import { StatRow } from "@/components/og/stat-row";
import type { ControlConfig } from "@/registry/lib/customizer-config";

export const statRowDemoConfig: ControlConfig = {
  color: { default: "#fafafa", label: "Value Color", type: "color" },
  columns: { default: 3, label: "Columns", max: 3, min: 1, type: "number" },
};

export const StatRowDemo = ({
  color,
  columns,
}: {
  color: string;
  columns: number;
}) => (
  <div
    style={{
      alignItems: "center",
      backgroundColor: "#09090b",
      color: "#fafafa",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "center",
      padding: "0px 72px",
      width: "100%",
    }}
  >
    <StatRow
      color={color}
      columns={columns}
      divider
      stats={[
        { label: "Stars", value: "14.2k" },
        { label: "Contributors", value: "128" },
        { label: "Downloads / mo", value: "420k" },
      ]}
    />
  </div>
);
