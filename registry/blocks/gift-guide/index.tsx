import { Badge } from "@/components/og/badge";

export interface GiftGuideProps {
  eyebrow: string;
  title: string;
  priceRange: string;
  gifts: string[];
}

export const GiftGuide = ({
  eyebrow,
  title,
  priceRange,
  gifts,
}: GiftGuideProps) => (
  <div
    style={{
      backgroundColor: "#faf7f2",
      color: "#1c1917",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "space-between",
      padding: "72px",
      position: "relative",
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
        background="#fee2e2"
        color="#b91c1c"
        style={{ fontSize: "24px", fontWeight: 600, padding: "10px 24px" }}
        uppercase
      >
        {eyebrow}
      </Badge>
      <Badge
        background="#1c1917"
        color="#fafaf9"
        style={{ fontSize: "28px", fontWeight: 700, padding: "12px 28px" }}
      >
        {priceRange}
      </Badge>
    </div>

    <div
      style={{
        display: "block",
        fontSize: title.length > 36 ? 64 : 82,
        fontWeight: 700,
        letterSpacing: "-0.03em",
        lineClamp: 2,
        lineHeight: 1.05,
        marginTop: "28px",
        maxWidth: "1000px",
        wordBreak: "break-word",
      }}
    >
      {title}
    </div>

    <div style={{ display: "flex", gap: "24px", marginTop: "48px" }}>
      {gifts.slice(0, 3).map((gift, index) => (
        <div
          key={index}
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid rgba(28,25,23,0.08)",
            borderRadius: "28px",
            display: "flex",
            flex: 1,
            flexDirection: "column",
            gap: "20px",
            padding: "24px",
          }}
        >
          <div
            style={{
              alignItems: "center",
              backgroundImage:
                index === 0
                  ? "linear-gradient(135deg, #fca5a5 0%, #ef4444 100%)"
                  : index === 1
                    ? "linear-gradient(135deg, #fcd34d 0%, #f59e0b 100%)"
                    : "linear-gradient(135deg, #a5b4fc 0%, #6366f1 100%)",
              borderRadius: "18px",
              display: "flex",
              height: "118px",
              justifyContent: "flex-end",
              padding: "14px",
              width: "100%",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.85)",
                borderRadius: "999px",
                color: "#1c1917",
                display: "flex",
                fontSize: "20px",
                fontWeight: 700,
                padding: "6px 14px",
              }}
            >
              {`0${index + 1}`}
            </div>
          </div>
          <div
            style={{
              display: "block",
              fontSize: "28px",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              lineClamp: 2,
              lineHeight: 1.25,
              wordBreak: "break-word",
            }}
          >
            {gift}
          </div>
        </div>
      ))}
    </div>
  </div>
);
