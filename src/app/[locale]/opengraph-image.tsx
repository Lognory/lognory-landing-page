import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

const COPY_BY_LOCALE = {
  tr: {
    headline: "Dükkandaki tüm rutin işler, siz işinize bakarken hallolsun.",
    sub: "WhatsApp yanıtları, randevular, günlük kasa özeti ve stok takibi — küçük esnaf için yapay zeka yardımcısı.",
    pills: ["WhatsApp", "Randevu", "Günlük Kasa", "Stok"]
  },
  en: {
    headline: "Everyday shop work handled, while you focus on customers.",
    sub: "Customer messages, bookings, daily register summaries, and stock alerts built for neighborhood businesses.",
    pills: ["Messages", "Bookings", "Daily Register", "Stock"]
  },
  de: {
    headline: "Der Betriebsalltag läuft mit, während Sie für Kunden da sind.",
    sub: "Kundennachrichten, Termine, Tagesabschluss und Bestandsinfos — entwickelt für kleine Betriebe.",
    pills: ["Nachrichten", "Termine", "Kasse", "Bestand"]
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
          backgroundColor: "#FFFFFF",
          color: "#0F172A",
          padding: "64px",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#0F172A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <div
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "4px",
                  backgroundColor: "#2563EB"
                }}
              />
            </div>
            <span style={{ fontSize: "30px", fontWeight: 700 }}>Lognory</span>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "#EFF6FF",
              color: "#1D4ED8",
              fontSize: "20px",
              fontWeight: 600
            }}
          >
            TR · EN · DE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "940px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em"
            }}
          >
            {copy.headline}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#475569"
            }}
          >
            {copy.sub}
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          {copy.pills.map((pill) => (
            <div
              key={pill}
              style={{
                padding: "12px 22px",
                borderRadius: "12px",
                backgroundColor: "#F8FAFC",
                border: "1px solid #E2E8F0",
                fontSize: "20px",
                fontWeight: 600,
                color: "#2563EB"
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
