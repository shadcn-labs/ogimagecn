import type { CSSProperties, ReactNode } from "react";

export interface IconTileProps {
  /** Tile background. Accepts colors and gradients. */
  background: string;
  /** Color inherited by the glyph via `currentColor`. */
  color?: string;
  /** Tile width and height in pixels. */
  size?: number;
  /** Corner radius of the tile. */
  radius?: number | string;
  /** Inline SVG glyph. Give it a `viewBox` and explicit width/height, and strip `<title>`. */
  children: ReactNode;
  /** Additional style applied to the tile. */
  style?: CSSProperties;
}

/**
 * Square tile with a centered inline SVG glyph. The tile has an explicit
 * `width`/`height`, so its size is fixed at `size` regardless of the
 * parent's alignment.
 */
export const IconTile = ({
  background,
  children,
  color,
  radius = 16,
  size = 80,
  style,
}: IconTileProps) => (
  <div
    style={{
      alignItems: "center",
      // Satori takes gradients only via `backgroundImage`; plain colors via `backgroundColor`.
      ...(background.includes("gradient")
        ? { backgroundImage: background }
        : { backgroundColor: background }),
      borderRadius: radius,
      display: "flex",
      flexShrink: 0,
      height: size,
      justifyContent: "center",
      width: size,
      // Satori throws on `undefined` style values, so optional ones are spread in.
      ...(color && { color }),
      ...style,
    }}
  >
    {children}
  </div>
);
