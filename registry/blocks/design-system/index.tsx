import { Badge } from "@/components/og/badge";
import { BrandMark } from "@/components/og/brand-mark";

export interface DesignSystemProps {
  title: string;
  description: string;
  version: string;
  colors: string[];
  brand: string;
  logo?: string;
}

export const DesignSystem = ({
  title,
  description,
  version,
  colors,
  brand,
  logo = "",
}: DesignSystemProps) => (
  <div
    style={{
      backgroundColor: "#09090b",
      backgroundImage:
        "radial-gradient(circle at 85% 10%, rgba(99,102,241,0.22), transparent 55%)",
      boxSizing: "border-box",
      color: "#fafafa",
      display: "flex",
      gap: "56px",
      height: "100%",
      padding: "64px 72px",
      width: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        flex: 1,
        flexDirection: "column",
        justifyContent: "space-between",
        minWidth: "0px",
      }}
    >
      <div style={{ alignItems: "center", display: "flex", gap: "14px" }}>
        <BrandMark background="#6366f1" radius={10} size={32} src={logo} />
        <div style={{ display: "flex", fontSize: "28px", fontWeight: 600 }}>
          {brand}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "block",
            fontSize: title.length > 18 ? 64 : 76,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            maxWidth: "520px",
            wordBreak: "break-word",
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: "#a1a1aa",
            display: "block",
            fontSize: "26px",
            lineHeight: 1.4,
            marginTop: "18px",
            maxWidth: "480px",
            wordBreak: "break-word",
          }}
        >
          {description}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div
          style={{
            color: "#71717a",
            display: "flex",
            fontSize: "18px",
            fontWeight: 600,
            letterSpacing: "0.12em",
          }}
        >
          COLOR TOKENS
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          {colors.slice(0, 5).map((color, index) => (
            <div
              key={`${color}-${index}`}
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <div
                style={{
                  backgroundColor: color,
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "16px",
                  display: "flex",
                  height: "60px",
                  width: "84px",
                }}
              />
              <div
                style={{
                  color: "#a1a1aa",
                  display: "flex",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
              >
                {color.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div
      style={{
        backgroundColor: "rgba(255,255,255,0.04)",
        border: "1px solid #27272a",
        borderRadius: "24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
        height: "100%",
        padding: "28px",
        width: "480px",
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div style={{ alignItems: "center", display: "flex", gap: "12px" }}>
          <div
            style={{
              alignItems: "center",
              backgroundColor: "#6366f1",
              borderRadius: "12px",
              display: "flex",
              height: "40px",
              justifyContent: "center",
              width: "40px",
            }}
          >
            <svg
              fill="none"
              height="22"
              stroke="#ffffff"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="22"
            >
              <path d="m12 2 9 5-9 5-9-5 9-5Z" />
              <path d="m3 12 9 5 9-5" />
              <path d="m3 17 9 5 9-5" />
            </svg>
          </div>
          <div
            style={{
              color: "#e4e4e7",
              display: "flex",
              fontSize: "24px",
              fontWeight: 600,
            }}
          >
            Components
          </div>
        </div>
        <Badge
          background="rgba(99,102,241,0.18)"
          borderColor="rgba(99,102,241,0.4)"
          color="#c7d2fe"
          style={{ fontSize: "20px", fontWeight: 600, padding: "6px 16px" }}
        >
          {version}
        </Badge>
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        <div
          style={{
            alignItems: "center",
            backgroundColor: "#6366f1",
            borderRadius: "12px",
            color: "#ffffff",
            display: "flex",
            fontSize: "22px",
            fontWeight: 600,
            padding: "12px 24px",
          }}
        >
          Get started
        </div>
        <div
          style={{
            alignItems: "center",
            border: "1px solid #3f3f46",
            borderRadius: "12px",
            color: "#e4e4e7",
            display: "flex",
            fontSize: "22px",
            fontWeight: 500,
            padding: "12px 24px",
          }}
        >
          Docs
        </div>
      </div>

      <div
        style={{
          alignItems: "center",
          backgroundColor: "#111113",
          border: "1px solid #27272a",
          borderRadius: "12px",
          display: "flex",
          gap: "12px",
          padding: "12px 16px",
        }}
      >
        <svg
          fill="none"
          height="20"
          stroke="#71717a"
          strokeLinecap="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="20"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <div style={{ color: "#71717a", display: "flex", fontSize: "20px" }}>
          Search components
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#111113",
          border: "1px solid #27272a",
          borderRadius: "12px",
          display: "flex",
          gap: "6px",
          padding: "6px",
        }}
      >
        <div
          style={{
            backgroundColor: "#27272a",
            borderRadius: "8px",
            color: "#fafafa",
            display: "flex",
            fontSize: "20px",
            fontWeight: 600,
            padding: "8px 18px",
          }}
        >
          Preview
        </div>
        <div
          style={{
            color: "#a1a1aa",
            display: "flex",
            fontSize: "20px",
            padding: "8px 18px",
          }}
        >
          Code
        </div>
        <div
          style={{
            color: "#a1a1aa",
            display: "flex",
            fontSize: "20px",
            padding: "8px 18px",
          }}
        >
          API
        </div>
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        <div
          style={{
            backgroundColor: "#111113",
            border: "1px solid #27272a",
            borderRadius: "12px",
            display: "flex",
            flex: 1,
            flexDirection: "column",
            gap: "6px",
            padding: "12px 16px",
          }}
        >
          <div
            style={{
              color: "#71717a",
              display: "flex",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.08em",
            }}
          >
            TYPOGRAPHY
          </div>
          <div style={{ color: "#e4e4e7", display: "flex", fontSize: "20px" }}>
            Inter · 76 / 64 / 24
          </div>
        </div>
        <div
          style={{
            backgroundColor: "#111113",
            border: "1px solid #27272a",
            borderRadius: "12px",
            display: "flex",
            flex: 1,
            flexDirection: "column",
            gap: "6px",
            padding: "12px 16px",
          }}
        >
          <div
            style={{
              color: "#71717a",
              display: "flex",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.08em",
            }}
          >
            RADIUS
          </div>
          <div style={{ color: "#e4e4e7", display: "flex", fontSize: "20px" }}>
            8 · 12 · 16 · 24
          </div>
        </div>
      </div>
    </div>
  </div>
);
