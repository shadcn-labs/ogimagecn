import { Badge } from "@/components/og/badge";
import { BrandMark } from "@/components/og/brand-mark";

export interface WorkshopProps {
  brand: string;
  title: string;
  seats: string;
  level: string;
  date: string;
  logo?: string;
}

export const Workshop = ({
  brand,
  title,
  seats,
  level,
  date,
  logo = "",
}: WorkshopProps) => (
  <div
    style={{
      backgroundColor: "#faf7f2",
      backgroundImage:
        "radial-gradient(circle at 100% 0%, rgba(234,88,12,0.14), transparent 55%)",
      color: "#18181b",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "space-between",
      padding: "80px",
      width: "100%",
    }}
  >
    <div style={{ alignItems: "center", display: "flex", gap: "14px" }}>
      <BrandMark background="#ea580c" radius={10} size={32} src={logo} />
      <div style={{ display: "flex", fontSize: "28px", fontWeight: 600 }}>
        {brand}
      </div>
    </div>

    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          display: "block",
          fontSize: title.length > 36 ? 64 : 82,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineClamp: 3,
          lineHeight: 1.04,
          maxWidth: "960px",
          wordBreak: "break-word",
        }}
      >
        {title}
      </div>
      <div
        style={{
          alignItems: "center",
          display: "flex",
          gap: "14px",
          marginTop: "32px",
        }}
      >
        <Badge
          background="#ea580c"
          color="#ffffff"
          style={{ fontSize: "28px", fontWeight: 700, padding: "12px 26px" }}
        >
          {seats}
        </Badge>
        <Badge
          background="rgba(234,88,12,0.1)"
          borderColor="rgba(234,88,12,0.35)"
          color="#c2410c"
          style={{ fontSize: "28px", padding: "12px 26px" }}
          uppercase
        >
          {level}
        </Badge>
      </div>
    </div>

    <div
      style={{
        alignItems: "center",
        borderTop: "1px solid rgba(24,24,27,0.12)",
        display: "flex",
        gap: "14px",
        paddingTop: "28px",
      }}
    >
      <svg
        fill="none"
        height="30"
        stroke="#ea580c"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="30"
      >
        <rect height="18" rx="2" width="18" x="3" y="4" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
      <div style={{ display: "flex", fontSize: "30px", fontWeight: 600 }}>
        {date}
      </div>
    </div>
  </div>
);
