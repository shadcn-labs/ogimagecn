import { Badge } from "@/components/og/badge";
import { BrandMark } from "@/components/og/brand-mark";

export interface CountdownProps {
  /** Days remaining until launch. */
  days: number;
  /** Caption shown under the countdown number. */
  caption: string;
  /** Launch date shown in the chip, e.g. "Mar 14, 2027". */
  date: string;
  brand: string;
  logo?: string;
}

export const Countdown = ({
  days,
  caption,
  date,
  brand,
  logo,
}: CountdownProps) => (
  <div
    style={{
      alignItems: "center",
      backgroundColor: "#09090b",
      backgroundImage:
        "radial-gradient(circle at 50% 0%, rgba(245,158,11,0.18), transparent 55%)",
      color: "#fafafa",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "center",
      padding: "96px",
      width: "100%",
    }}
  >
    <Badge
      background="rgba(245,158,11,0.15)"
      borderColor="rgba(245,158,11,0.4)"
      color="#f59e0b"
      style={{
        alignSelf: "center",
        fontSize: "24px",
        fontWeight: 600,
        padding: "8px 18px",
      }}
      uppercase
    >
      <div
        style={{
          backgroundColor: "#f59e0b",
          borderRadius: "999px",
          height: "10px",
          width: "10px",
        }}
      />
      {date}
    </Badge>

    <div
      style={{
        display: "flex",
        fontSize: "280px",
        fontWeight: 800,
        letterSpacing: "-0.05em",
        lineHeight: 1,
        marginTop: "32px",
      }}
    >
      {days}
    </div>

    <div
      style={{
        display: "block",
        fontSize: "32px",
        letterSpacing: "0.18em",
        lineHeight: 1.4,
        marginTop: "16px",
        textAlign: "center",
        textTransform: "uppercase",
      }}
    >
      Days remaining
    </div>

    <div
      style={{
        color: "#a1a1aa",
        display: "block",
        fontSize: "32px",
        lineClamp: 2,
        lineHeight: 1.4,
        marginTop: "28px",
        maxWidth: "760px",
        textAlign: "center",
        wordBreak: "break-word",
      }}
    >
      {caption}
    </div>

    <div
      style={{
        alignItems: "center",
        bottom: "56px",
        color: "#fafafa",
        display: "flex",
        fontSize: "26px",
        fontWeight: 600,
        gap: "12px",
        position: "absolute",
      }}
    >
      <BrandMark background="#f59e0b" size={28} src={logo} />
      {brand}
    </div>
  </div>
);
