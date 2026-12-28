import { Badge } from "@/components/og/badge";
import { BrandMark } from "@/components/og/brand-mark";

export interface PressReleaseProps {
  /** Chip text, e.g. "For immediate release". */
  label: string;
  title: string;
  excerpt: string;
  /** Date line, e.g. "June 5, 2026". */
  date: string;
  /** Contact line, e.g. "press@ogimagecn.com". */
  contact: string;
  brand: string;
  logo?: string;
}

export const PressRelease = ({
  brand,
  contact,
  date,
  excerpt,
  label,
  logo,
  title,
}: PressReleaseProps) => (
  <div
    style={{
      backgroundColor: "#0a0a0a",
      backgroundImage:
        "radial-gradient(circle at 100% 0%, rgba(59,130,246,0.18), transparent 55%)",
      color: "#fafafa",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "space-between",
      padding: "80px",
      width: "100%",
    }}
  >
    <div
      style={{
        alignItems: "center",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Badge
        background="rgba(59,130,246,0.15)"
        borderColor="rgba(59,130,246,0.4)"
        color="#93c5fd"
        style={{ alignSelf: "flex-start" }}
        uppercase
      >
        {label}
      </Badge>
      <div
        style={{
          alignItems: "center",
          display: "flex",
          fontSize: "28px",
          fontWeight: 600,
          gap: "12px",
        }}
      >
        <BrandMark background="#3b82f6" size={36} src={logo} />
        {brand}
      </div>
    </div>

    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          display: "block",
          fontSize: title.length > 48 ? 64 : 78,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineClamp: 3,
          lineHeight: 1.05,
          maxWidth: "1000px",
          wordBreak: "break-word",
        }}
      >
        {title}
      </div>
      <div
        style={{
          color: "#a1a1aa",
          display: "block",
          fontSize: "34px",
          lineClamp: 2,
          lineHeight: 1.4,
          marginTop: "28px",
          maxWidth: "920px",
          wordBreak: "break-word",
        }}
      >
        {excerpt}
      </div>
    </div>

    <div
      style={{
        alignItems: "center",
        color: "#a1a1aa",
        display: "flex",
        fontSize: "28px",
        gap: "16px",
      }}
    >
      <div
        style={{
          backgroundColor: "#3b82f6",
          borderRadius: "999px",
          height: "10px",
          width: "10px",
        }}
      />
      {date} · {contact}
    </div>
  </div>
);
