import { Badge } from "@/components/og/badge";

export interface AnnualReportProps {
  year: string;
  title: string;
  summary: string;
  stats: string[];
}

const MAX_STATS = 4;

export const AnnualReport = ({
  year,
  title,
  summary,
  stats,
}: AnnualReportProps) => (
  <div
    style={{
      backgroundColor: "#0a0f1c",
      backgroundImage:
        "radial-gradient(circle at 100% 0%, rgba(59,130,246,0.22), transparent 50%), radial-gradient(circle at 0% 100%, rgba(16,185,129,0.14), transparent 45%)",
      color: "#f8fafc",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "space-between",
      padding: "80px",
      position: "relative",
      width: "100%",
    }}
  >
    <div
      style={{
        alignItems: "center",
        display: "flex",
        flexDirection: "row",
        gap: "40px",
      }}
    >
      <div
        style={{
          alignItems: "center",
          backgroundImage: "linear-gradient(135deg, #2563eb, #7c3aed)",
          border: "1px solid rgba(250,250,250,0.18)",
          borderRadius: "28px",
          display: "flex",
          flexShrink: 0,
          height: "176px",
          justifyContent: "center",
          width: "176px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: year.length > 4 ? 48 : 64,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          {year}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "820px",
        }}
      >
        <Badge
          background="rgba(52,211,153,0.15)"
          borderColor="rgba(52,211,153,0.35)"
          color="#34d399"
          style={{ alignSelf: "flex-start", fontSize: "24px" }}
          uppercase
        >
          Annual Report
        </Badge>
        <div
          style={{
            display: "block",
            fontSize: title.length > 56 ? 54 : 68,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineClamp: 2,
            lineHeight: 1.08,
            wordBreak: "break-word",
          }}
        >
          {title}
        </div>
      </div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      <div
        style={{
          color: "#cbd5e1",
          display: "block",
          fontSize: "30px",
          lineClamp: 2,
          lineHeight: 1.4,
          maxWidth: "960px",
          wordBreak: "break-word",
        }}
      >
        {summary}
      </div>

      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        {stats.slice(0, MAX_STATS).map((stat, index) => (
          <Badge
            background="rgba(96,165,250,0.14)"
            borderColor="rgba(96,165,250,0.32)"
            color="#93c5fd"
            key={`${stat}-${index}`}
            style={{ fontSize: "28px", fontWeight: 600, padding: "14px 26px" }}
          >
            {stat}
          </Badge>
        ))}
      </div>
    </div>
  </div>
);
