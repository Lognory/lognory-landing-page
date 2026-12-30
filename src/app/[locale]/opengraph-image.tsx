import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

const COPY_BY_LOCALE = {
  tr: {
    headline: "Python ve C# loglarınızı anında izleyin, saniyeler içinde bulun.",
    sub: "Ağır altyapı yükü olmadan yüksek hızlı yapısal log toplama, canlı akış izleme ve anlık trace arama."
  },
  en: {
    headline: "Monitor Python & C# logs live. Find root cause in seconds.",
    sub: "High-speed structured log ingestion, live tail streaming, and trace-based search without infrastructure bloat."
  },
  de: {
    headline: "Python- & C#-Logs live überwachen. Ursachen in Sekunden finden.",
    sub: "Strukturierte Log-Erfassung, Live-Tail-Streaming und Trace-Suche für Python & .NET ohne Ballast."
  }
} as const;

export default async function OpenGraphImage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy =
    COPY_BY_LOCALE[locale as keyof typeof COPY_BY_LOCALE] ?? COPY_BY_LOCALE.tr;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090C10",
          color: "#F8FAFC",
          padding: "64px",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "10px",
                backgroundColor: "#11161D",
                border: "1px solid #2A3646",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <div
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "3px",
                  backgroundColor: "#3B82F6"
                }}
              />
            </div>
            <span style={{ fontSize: "30px", fontWeight: 700 }}>Lognory</span>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#11161D",
              border: "1px solid #1E2733",
              color: "#93C5FD",
              fontSize: "18px",
              fontWeight: 600
            }}
          >
            Python · C# .NET
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em"
            }}
          >
            {copy.headline}
          </div>
          <div
            style={{
              fontSize: "23px",
              lineHeight: 1.45,
              color: "#94A3B8"
            }}
          >
            {copy.sub}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            padding: "18px 24px",
            borderRadius: "14px",
            backgroundColor: "#11161D",
            border: "1px solid #1E2733",
            fontFamily: "monospace",
            fontSize: "18px"
          }}
        >
          <span style={{ color: "#10B981" }}>INFO</span>
          <span style={{ color: "#94A3B8" }}>[Python]</span>
          <span>billing.invoice.created</span>
          <span style={{ color: "#64748B" }}>|</span>
          <span style={{ color: "#F59E0B" }}>WARN</span>
          <span style={{ color: "#94A3B8" }}>[C# .NET]</span>
          <span>pos.gateway.retry</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
