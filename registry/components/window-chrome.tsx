import type { CSSProperties, ReactNode } from "react";

export interface WindowChromeProps {
  /** Content rendered inside the window body. */
  children: ReactNode;
  /** Window title shown in the title bar. */
  title?: string;
  /** URL displayed inside the address pill when `variant` is `"browser"`. */
  url?: string;
  /** Frame style: `"browser"` includes an address bar; `"app"` shows a title bar. */
  variant?: "browser" | "app";
  /** Background color of the window frame. */
  background?: string;
  /** Border color for the window frame and header divider. */
  borderColor?: string;
  /** Optional inline style overrides for the outer window container. */
  style?: CSSProperties;
}

/**
 * macOS-style browser or application window frame with traffic-light dots
 * and an `overflow: "hidden"` content body.
 */
export const WindowChrome = ({
  children,
  title,
  url,
  variant = "browser",
  background = "#18181b",
  borderColor = "rgba(250,250,250,0.12)",
  style,
}: WindowChromeProps) => {
  const headerLabel =
    variant === "browser" ? (url ?? title) : (title ?? url);

  return (
    <div
      style={{
        backgroundColor: background,
        border: `1px solid ${borderColor}`,
        borderRadius: "16px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        width: "100%",
        ...style,
      }}
    >
      <div
        style={{
          alignItems: "center",
          borderBottom: `1px solid ${borderColor}`,
          display: "flex",
          flexDirection: "row",
          gap: "16px",
          padding: "14px 20px",
        }}
      >
        <div
          style={{
            alignItems: "center",
            display: "flex",
            flexDirection: "row",
            gap: "8px",
          }}
        >
          <div
            style={{
              backgroundColor: "#ef4444",
              borderRadius: "999px",
              height: "12px",
              width: "12px",
            }}
          />
          <div
            style={{
              backgroundColor: "#eab308",
              borderRadius: "999px",
              height: "12px",
              width: "12px",
            }}
          />
          <div
            style={{
              backgroundColor: "#22c55e",
              borderRadius: "999px",
              height: "12px",
              width: "12px",
            }}
          />
        </div>
        {headerLabel ? (
          <div
            style={{
              alignItems: "center",
              color: "#a1a1aa",
              display: "flex",
              flex: 1,
              fontSize: "18px",
              fontWeight: 500,
              justifyContent: "center",
              ...(variant === "browser" && {
                backgroundColor: "rgba(250,250,250,0.06)",
                borderRadius: "8px",
                padding: "6px 16px",
              }),
            }}
          >
            {headerLabel}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
};
