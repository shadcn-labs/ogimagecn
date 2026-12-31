import { Badge } from "@/components/og/badge";
import { WindowChrome } from "@/components/og/window-chrome";

export interface WebsiteTemplateProps {
  name: string;
  description: string;
  url: string;
  stack: string[];
}

export const WebsiteTemplate = ({
  name,
  description,
  url,
  stack,
}: WebsiteTemplateProps) => (
  <div
    style={{
      backgroundColor: "#0a0a0a",
      color: "#fafafa",
      display: "flex",
      height: "100%",
      padding: "56px 64px",
      width: "100%",
    }}
  >
    <WindowChrome
      background="#111113"
      style={{ flex: 1, height: "100%" }}
      url={url}
      variant="browser"
    >
      <div
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(124,58,237,0.35) 0%, rgba(10,10,10,0) 55%), radial-gradient(circle at 90% 100%, rgba(56,189,248,0.25) 0%, rgba(10,10,10,0) 50%)",
          display: "flex",
          flex: 1,
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 56px",
        }}
      >
        <div style={{ alignItems: "center", display: "flex", gap: "12px" }}>
          <div
            style={{
              backgroundColor: "#7c3aed",
              borderRadius: "8px",
              display: "flex",
              height: "16px",
              width: "16px",
            }}
          />
          <div
            style={{
              color: "#a1a1aa",
              display: "flex",
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Website Template
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "block",
              fontSize: name.length > 24 ? 66 : 82,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineClamp: 2,
              lineHeight: 1.02,
              maxWidth: "880px",
              wordBreak: "break-word",
            }}
          >
            {name}
          </div>
          <div
            style={{
              color: "#a1a1aa",
              display: "block",
              fontSize: "28px",
              lineClamp: 2,
              lineHeight: 1.4,
              marginTop: "18px",
              maxWidth: "800px",
              wordBreak: "break-word",
            }}
          >
            {description}
          </div>
        </div>

        <div style={{ alignItems: "center", display: "flex", gap: "12px" }}>
          {stack.slice(0, 5).map((item) => (
            <Badge
              background="rgba(250,250,250,0.06)"
              borderColor="rgba(250,250,250,0.14)"
              color="#e4e4e7"
              key={item}
              style={{ fontSize: "22px", padding: "8px 18px" }}
            >
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </WindowChrome>
  </div>
);
