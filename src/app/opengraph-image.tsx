import { ImageResponse } from "next/og";
import { site } from "../lib/site";

export const alt = site.seo.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const domain = new URL(site.url).hostname;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050507",
          color: "#F5F5F7",
          padding: "62px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                width: 46,
                height: 46,
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #3A3A44",
                borderRadius: 4,
                fontSize: 15,
                letterSpacing: "-0.04em",
              }}
            >
              F/F
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 18,
                letterSpacing: "0.02em",
                fontWeight: 600,
              }}
            >
              FRAMES BY FOTEK
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 16,
              color: "#A1A1AA",
            }}
          >
            Montaż wideo i motion design
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", width: 76, height: 4, background: "#A78BFA" }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 92,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            <div style={{ display: "flex" }}>MONTAŻ WIDEO</div>
            <div style={{ display: "flex" }}>
              KTÓRY MA&nbsp;<span style={{ color: "#A78BFA" }}>RYTM</span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid #27272F",
            paddingTop: 24,
            fontSize: 15,
            color: "#A1A1AA",
          }}
        >
          <div style={{ display: "flex" }}>{domain}</div>
          <div style={{ display: "flex" }}>
            Reels · Shorts · Montaż wideo · Motion design
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
