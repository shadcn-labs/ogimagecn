import { AvatarGroup } from "@/components/og/avatar-group";
import { Badge } from "@/components/og/badge";

export interface PanelProps {
  label: string;
  title: string;
  names: string[];
  brand: string;
  images?: string[];
}

export const Panel = ({
  label,
  title,
  names,
  brand,
  images = [],
}: PanelProps) => {
  const panelists = names.join(" · ");

  return (
    <div
      style={{
        backgroundColor: "#09090b",
        backgroundImage:
          "radial-gradient(circle at 12% 0%, rgba(139,92,246,0.24), transparent 52%)",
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
          background="rgba(139,92,246,0.16)"
          borderColor="rgba(167,139,250,0.4)"
          color="#c4b5fd"
          uppercase
        >
          <div
            style={{
              backgroundColor: "#a78bfa",
              borderRadius: "999px",
              height: "12px",
              width: "12px",
            }}
          />
          {label}
        </Badge>
        <div
          style={{
            color: "#a1a1aa",
            display: "flex",
            fontSize: "28px",
            fontWeight: 600,
          }}
        >
          {brand}
        </div>
      </div>

      <div
        style={{
          display: "block",
          fontSize: title.length > 48 ? 64 : 80,
          fontWeight: 700,
          letterSpacing: "-0.035em",
          lineClamp: 3,
          lineHeight: 1.04,
          maxWidth: "1020px",
          wordBreak: "break-word",
        }}
      >
        {title}
      </div>

      <div style={{ alignItems: "center", display: "flex", gap: "28px" }}>
        <AvatarGroup
          max={3}
          names={names}
          ringColor="#09090b"
          size={88}
          srcs={images}
        />
        {panelists ? (
          <div
            style={{
              backgroundColor: "rgba(250,250,250,0.16)",
              display: "flex",
              height: "56px",
              width: "1px",
            }}
          />
        ) : null}
        {panelists ? (
          <div
            style={{
              color: "#f4f4f5",
              display: "block",
              fontSize: "30px",
              fontWeight: 600,
              lineClamp: 2,
              lineHeight: 1.3,
              wordBreak: "break-word",
            }}
          >
            {panelists}
          </div>
        ) : null}
      </div>
    </div>
  );
};
