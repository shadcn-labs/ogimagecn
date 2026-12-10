import type { ReactNode } from "react";

const TRAFFIC_LIGHTS = ["#ff5f57", "#febc2e", "#28c840"] as const;

export interface WindowChromeProps {
  /** Window title, centered in the `app` variant and used as the address when `url` is missing in `browser`. */
  title?: string;
  /** Address shown in the browser variant's URL bar. Ignored by the `app` variant. */
  url?: string;
  /** Chrome style: a browser address bar or a native app title bar. */
  variant?: "browser" | "app";
  /** Content slot rendered below the title bar. */
  children: ReactNode;
}

/**
 * A window frame with traffic-light dots, a title or URL bar, and a content
 * slot below. Compose blocks into it to make screenshots feel like real UI.
 */
export const WindowChrome = ({
  title,
  url,
  variant = "browser",
  children,
}: WindowChromeProps) => {
  const label = variant === "browser" ? (url ?? title) : title;

  return (
    <div
      style={{
        backgroundColor: "#09090b",
        border: "1px solid rgba(250,250,250,0.12)",
        borderRadius: "20px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          backgroundColor: "#141418",
          borderBottom: "1px solid rgba(250,250,250,0.08)",
          display: "flex",
          flexShrink: 0,
          gap: "16px",
          padding: "18px 24px",
        }}
      >
        <div style={{ display: "flex", flexShrink: 0, gap: "10px" }}>
          {TRAFFIC_LIGHTS.map((color) => (
            <div
              key={color}
              style={{
                backgroundColor: color,
                borderRadius: "999px",
                display: "flex",
                height: "14px",
                width: "14px",
              }}
            />
          ))}
        </div>

        <div
          style={{
            alignItems: "center",
            display: "flex",
            flexGrow: 1,
            justifyContent: "center",
            minWidth: "0px",
          }}
        >
          {variant === "browser" ? (
            <div
              style={{
                alignItems: "center",
                backgroundColor: "#09090b",
                border: "1px solid rgba(250,250,250,0.08)",
                borderRadius: "999px",
                display: "flex",
                justifyContent: "center",
                maxWidth: "520px",
                minHeight: "42px",
                overflow: "hidden",
                padding: "8px 22px",
                width: "100%",
              }}
            >
              <div
                style={{
                  color: "#a1a1aa",
                  display: "flex",
                  flexShrink: 1,
                  fontSize: "20px",
                  justifyContent: "center",
                  overflow: "hidden",
                  textAlign: "center",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  width: "100%",
                }}
              >
                {label}
              </div>
            </div>
          ) : (
            <div
              style={{
                color: "#e4e4e7",
                display: "flex",
                flexShrink: 1,
                fontSize: "22px",
                fontWeight: 600,
                maxWidth: "100%",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexShrink: 0, width: "62px" }} />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
};
