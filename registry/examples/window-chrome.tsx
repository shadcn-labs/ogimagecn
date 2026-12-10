import { WindowChrome } from "@/components/og/window-chrome";
import type { ControlConfig } from "@/registry/lib/customizer-config";

export const windowChromeDemoConfig: ControlConfig = {
  title: { default: "ogimagecn", label: "Title", type: "text" },
  url: { default: "ogimagecn.vercel.app", label: "URL", type: "text" },
  variant: {
    default: "browser",
    label: "Variant",
    options: ["browser", "app"],
    type: "select",
  },
};

export const WindowChromeDemo = ({
  title,
  url,
  variant,
}: {
  title: string;
  url: string;
  variant: "browser" | "app";
}) => (
  <div
    style={{
      alignItems: "center",
      backgroundColor: "#050507",
      color: "#fafafa",
      display: "flex",
      height: "100%",
      justifyContent: "center",
      padding: "64px",
      width: "100%",
    }}
  >
    <WindowChrome title={title} url={url} variant={variant}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          padding: "56px",
        }}
      >
        <div style={{ alignItems: "center", display: "flex", gap: "14px" }}>
          <div
            style={{
              backgroundColor: "#6366f1",
              borderRadius: "10px",
              display: "flex",
              height: "40px",
              width: "40px",
            }}
          />
          <div
            style={{
              color: "#a1a1aa",
              display: "flex",
              fontSize: "24px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            OG image components
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "62px",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            maxWidth: "760px",
            wordBreak: "break-word",
          }}
        >
          Previews that look like the product they ship in.
        </div>
        <div style={{ display: "flex", gap: "16px" }}>
          {[220, 160, 120].map((width) => (
            <div
              key={width}
              style={{
                backgroundColor: "rgba(250,250,250,0.08)",
                borderRadius: "999px",
                display: "flex",
                height: "18px",
                width: `${width}px`,
              }}
            />
          ))}
        </div>
      </div>
    </WindowChrome>
  </div>
);
