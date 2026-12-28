import { IconTile } from "@/components/og/icon-tile";
import type { ControlConfig } from "@/registry/lib/customizer-config";

export const iconTileDemoConfig: ControlConfig = {
  background: { default: "#7c3aed", label: "Background", type: "color" },
  color: { default: "#ffffff", label: "Glyph color", type: "color" },
};

export const IconTileDemo = ({
  background,
  color,
}: {
  background: string;
  color: string;
}) => (
  <div
    style={{
      alignItems: "center",
      backgroundColor: "#09090b",
      color: "#fafafa",
      display: "flex",
      flexDirection: "column",
      gap: "56px",
      height: "100%",
      justifyContent: "center",
      width: "100%",
    }}
  >
    <div style={{ alignItems: "center", display: "flex", gap: "24px" }}>
      <IconTile background={background} color={color} radius={20} size={120}>
        <svg
          fill="none"
          height={56}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          width={56}
        >
          <path d="M12 2l2.9 6.26 6.6.56-5 4.36 1.5 6.45L12 16.9 5.99 19.63 7.5 13.18 2.5 8.82l6.6-.56L12 2z" />
        </svg>
      </IconTile>
      <IconTile background={background} color={color} radius={20} size={120}>
        <svg fill="currentColor" height={56} viewBox="0 0 24 24" width={56}>
          <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />
        </svg>
      </IconTile>
      <IconTile background={background} color={color} radius={20} size={120}>
        <svg
          fill="none"
          height={56}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          width={56}
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </IconTile>
    </div>
    <div style={{ alignItems: "center", display: "flex", gap: "24px" }}>
      <IconTile background={background} color={color} radius={999} size={72}>
        <svg fill="currentColor" height={34} viewBox="0 0 24 24" width={34}>
          <path d="M12 21s-7.5-4.7-9.7-9C.8 8.9 2.6 5.2 5.8 5.2c1.9 0 3.6 1 4.6 2.6.9-1.6 2.6-2.6 4.6-2.6 3.2 0 5 3.7 3.5 7.1C19.5 16.3 12 21 12 21z" />
        </svg>
      </IconTile>
      <div style={{ display: "flex", fontSize: "48px", fontWeight: 700 }}>
        Icon Tile
      </div>
    </div>
  </div>
);
