import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { kpis, profile } from "@/lib/data";

// 1200×630 social card (LinkedIn, X, Slack, WhatsApp previews). Generated once at build time.
export const alt = `${profile.name}: AI Infra · Distributed Systems · Data`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CYAN = "#38bdf8";
const GRID = "rgba(56, 189, 248, 0.07)";

// Read at module scope (build time) so the card is prerendered once instead of on every request.
const portrait = await readFile(join(process.cwd(), "public/dp.png"), "base64");

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#05070d",
          backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 56px 72px", width: 780 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, letterSpacing: 3, color: "#6ee7b7" }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#10b981" }} />
            OPEN TO SWE-I / SDE-I / AI-INFRA / DATA ROLES
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, fontWeight: 700, color: "#ffffff", lineHeight: 1.02, letterSpacing: -2 }}>{profile.firstLine}</div>
            <div style={{ fontSize: 84, fontWeight: 700, color: CYAN, lineHeight: 1.02, letterSpacing: -2 }}>{profile.secondLine}</div>
            <div style={{ marginTop: 24, fontSize: 26, color: "#94a3b8" }}>
              AI/ML &amp; Data Automation @ General Motors · Bengaluru
            </div>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {kpis.map((k) => (
              <div
                key={k.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "14px 18px",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  borderRadius: 14,
                  background: "rgba(11, 17, 32, 0.85)",
                  width: 158,
                }}
              >
                <div style={{ fontSize: 26, fontWeight: 700, color: CYAN }}>{k.value}</div>
                <div style={{ marginTop: 6, fontSize: 14, color: "#94a3b8" }}>{k.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", position: "relative", width: 420, height: "100%", alignItems: "flex-end", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              position: "absolute",
              bottom: 0,
              width: 360,
              height: 540,
              borderTopLeftRadius: 180,
              borderTopRightRadius: 180,
              overflow: "hidden",
              border: "2px solid rgba(56, 189, 248, 0.45)",
              borderBottom: "none",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> */}
            <img src={`data:image/png;base64,${portrait}`} width={360} height={429} alt="" style={{ width: 360, height: 540, objectFit: "cover", objectPosition: "top" }} />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 220,
                backgroundImage: "linear-gradient(to top, #05070d, rgba(5, 7, 13, 0))",
              }}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
