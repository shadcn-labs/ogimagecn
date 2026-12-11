import { WindowChrome } from "@/components/og/window-chrome";
import type { ControlConfig } from "@/registry/lib/customizer-config";

export const windowChromeDemoConfig: ControlConfig = {
  title: { default: "Dashboard", label: "Title", type: "text" },
  url: { default: "https://ogimagecn.com", label: "URL", type: "text" },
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
      backgroundColor: "#09090b",
      color: "#fafafa",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "center",
      padding: "48px 72px",
      width: "100%",
    }}
  >
    <WindowChrome style={{ height: "100%" }} title={title} url={url} variant={variant}>
      <div
        style={{
          alignItems: "center",
          color: "#e4e4e7",
          display: "flex",
          flex: 1,
          fontSize: "34px",
          fontWeight: 600,
          justifyContent: "center",
          padding: "32px",
        }}
      >
        Window body content
      </div>
    </WindowChrome>
  </div>
);
