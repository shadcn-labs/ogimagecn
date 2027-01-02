import { Avatar } from "@/components/og/avatar";
import { Badge } from "@/components/og/badge";

export interface SpeakerProps {
  label: string;
  event: string;
  name: string;
  role: string;
  title: string;
  avatar?: string;
}

export const Speaker = ({
  label,
  event,
  name,
  role,
  title,
  avatar = "",
}: SpeakerProps) => (
  <div
    style={{
      alignItems: "center",
      backgroundColor: "#0a0a0a",
      backgroundImage:
        "radial-gradient(circle at 100% 50%, rgba(56,189,248,0.22), transparent 55%)",
      // The satori package defaults to content-box, next/og to border-box.
      boxSizing: "border-box",
      color: "#fafafa",
      display: "flex",
      gap: "64px",
      height: "100%",
      padding: "72px",
      width: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        flex: 1,
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
      }}
    >
      <div style={{ alignItems: "center", display: "flex", gap: "20px" }}>
        <Badge
          background="rgba(56,189,248,0.15)"
          borderColor="rgba(56,189,248,0.4)"
          color="#38bdf8"
          style={{ flexShrink: 0, maxWidth: "60%" }}
          uppercase
        >
          <div
            style={{ display: "block", lineClamp: 1, wordBreak: "break-word" }}
          >
            {label}
          </div>
        </Badge>
        <div
          style={{
            color: "#a1a1aa",
            display: "block",
            flex: 1,
            fontSize: "28px",
            lineClamp: 1,
            wordBreak: "break-word",
          }}
        >
          {event}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "block",
            fontSize: name.length > 16 ? 56 : 84,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineClamp: name.length > 16 ? 3 : 2,
            lineHeight: 1.05,
            wordBreak: "break-word",
          }}
        >
          {name}
        </div>
        <div
          style={{
            color: "#38bdf8",
            display: "block",
            fontSize: "32px",
            fontWeight: 600,
            lineClamp: 1,
            marginTop: "12px",
            wordBreak: "break-word",
          }}
        >
          {role}
        </div>
      </div>

      <div
        style={{
          borderLeft: "4px solid #38bdf8",
          display: "flex",
          paddingLeft: "24px",
        }}
      >
        <div
          style={{
            color: "#e4e4e7",
            display: "block",
            flex: 1,
            fontSize: title.length > 60 ? 32 : 40,
            fontWeight: 500,
            lineClamp: 3,
            lineHeight: 1.25,
            wordBreak: "break-word",
          }}
        >
          {title}
        </div>
      </div>
    </div>

    <div
      style={{
        border: "2px solid rgba(56,189,248,0.35)",
        borderRadius: "999px",
        display: "flex",
        flexShrink: 0,
        padding: "20px",
      }}
    >
      <Avatar
        background="#38bdf8"
        color="#0a0a0a"
        name={name}
        size={360}
        src={avatar}
      />
    </div>
  </div>
);
