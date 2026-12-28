import { Badge } from "@/components/og/badge";
import { BrandMark } from "@/components/og/brand-mark";

export interface YearInReviewProps {
  /** Review year, e.g. "2025". */
  year: string;
  /** Announcement chip text, e.g. "Year in review". */
  label: string;
  value1: string;
  label1: string;
  value2: string;
  label2: string;
  value3: string;
  label3: string;
  brand: string;
  logo?: string;
}

export const YearInReview = ({
  brand,
  label,
  label1,
  label2,
  label3,
  logo,
  value1,
  value2,
  value3,
  year,
}: YearInReviewProps) => (
  <div
    style={{
      backgroundColor: "#0a0a0a",
      backgroundImage:
        "radial-gradient(circle at 100% 0%, rgba(251,191,36,0.16), transparent 50%)",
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
        background="rgba(251,191,36,0.15)"
        borderColor="rgba(251,191,36,0.4)"
        color="#fbbf24"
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
        <BrandMark background="#fbbf24" size={36} src={logo} />
        {brand}
      </div>
    </div>

    <div
      style={{
        display: "block",
        fontSize: "240px",
        fontWeight: 800,
        letterSpacing: "-0.05em",
        lineHeight: 1,
      }}
    >
      {year}
    </div>

    <div
      style={{
        display: "flex",
        gap: "64px",
      }}
    >
      {[
        { label: label1, value: value1 },
        { label: label2, value: value2 },
        { label: label3, value: value3 },
      ].map((stat) => (
        <div
          key={stat.label}
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <div
            style={{
              display: "block",
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {stat.value}
          </div>
          <div
            style={{
              color: "#a1a1aa",
              display: "block",
              fontSize: "26px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  </div>
);
