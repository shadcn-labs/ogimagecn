import { Badge } from "@/components/og/badge";
import { Divider } from "@/components/og/divider";

export interface PortfolioProps {
  title: string;
  description: string;
  roles: string[];
  meta: string;
  image?: string;
  brand: string;
}

export const Portfolio = ({
  title,
  description,
  roles,
  meta,
  image,
  brand,
}: PortfolioProps) => {
  const fallback =
    "linear-gradient(135deg, #0f172a 0%, #0e7490 50%, #22d3ee 100%)";

  return (
    <div
      style={{
        backgroundColor: "#0a0a0a",
        color: "#fafafa",
        display: "flex",
        gap: "56px",
        height: "100%",
        padding: "72px",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "space-between",
          width: "620px",
        }}
      >
        <div
          style={{
            color: "#a1a1aa",
            display: "flex",
            fontSize: "26px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {brand}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "block",
              fontSize: title.length > 32 ? 60 : 72,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineClamp: 2,
              lineHeight: 1.05,
              wordBreak: "break-word",
            }}
          >
            {title}
          </div>
          <div
            style={{
              color: "#a1a1aa",
              display: "block",
              fontSize: "28px",
              lineClamp: 2,
              lineHeight: 1.4,
              marginTop: "20px",
              wordBreak: "break-word",
            }}
          >
            {description}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "32px",
              maxHeight: "96px",
              overflow: "hidden",
            }}
          >
            {roles.slice(0, 4).map((role) => (
              <Badge
                background="rgba(34,211,238,0.12)"
                borderColor="rgba(34,211,238,0.35)"
                color="#67e8f9"
                key={role}
                style={{
                  fontSize: "20px",
                  maxWidth: "300px",
                  padding: "6px 16px",
                }}
              >
                <span
                  style={{
                    display: "block",
                    lineClamp: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    wordBreak: "break-word",
                  }}
                >
                  {role}
                </span>
              </Badge>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Divider color="#27272a" />
          <div style={{ color: "#71717a", display: "flex", fontSize: "24px" }}>
            {meta}
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#18181b",
          backgroundImage: image ? `url(${image})` : fallback,
          backgroundPosition: "center",
          backgroundSize: "cover",
          border: "1px solid #27272a",
          borderRadius: "28px",
          display: "flex",
          flexShrink: 0,
          height: "486px",
          width: "380px",
        }}
      />
    </div>
  );
};
