import { ImageResponse } from "next/og";

export const alt =
  "Smart Utility Box APP — ferramentas online gratuitas: texto, imagens, conversores, calculadoras e geradores";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          padding: "72px 80px",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#fafafa",
              marginRight: 16,
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 5,
              color: "#a1a1aa",
            }}
          >
            FERRAMENTAS ONLINE GRATUITAS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                fontSize: 88,
                fontWeight: 700,
                letterSpacing: -3,
                lineHeight: 1,
              }}
            >
              Smart Utility Box
            </div>
            <div
              style={{
                marginLeft: 24,
                padding: "10px 22px",
                border: "2px solid #3f3f46",
                borderRadius: 999,
                fontSize: 30,
                fontWeight: 600,
                letterSpacing: 3,
                color: "#a1a1aa",
              }}
            >
              APP
            </div>
          </div>
          <div
            style={{
              marginTop: 28,
              maxWidth: 920,
              fontSize: 30,
              lineHeight: 1.4,
              color: "#a1a1aa",
            }}
          >
            Texto, imagens, conversores, calculadoras e geradores — tudo no
            navegador, sem cadastro.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#71717a",
          }}
        >
          <div>smartboxutility.com</div>
          <div>PhanterAI Creative Agency</div>
        </div>
      </div>
    ),
    size
  );
}
