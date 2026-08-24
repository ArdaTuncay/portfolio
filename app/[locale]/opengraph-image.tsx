import { ImageResponse } from "next/og";
import type { Locale } from "@/i18n/routing";

export const runtime = "edge";
export const alt = "Arda Tuncay";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const eyebrow: Record<Locale, string> = {
  tr: "OTONOM SİSTEMLER & YAPAY ZEKA GELİŞTİRİCİSİ",
  en: "AUTONOMOUS SYSTEMS & AI DEVELOPER",
};

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#0a0a0a",
          color: "#f4f4f2",
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
            opacity: 0.6,
            fontWeight: 700,
          }}
        >
          {eyebrow[locale] ?? eyebrow.tr}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 132,
            fontWeight: 800,
            lineHeight: 0.88,
            letterSpacing: -2,
          }}
        >
          <div>ARDA</div>
          <div>TUNCAY</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
