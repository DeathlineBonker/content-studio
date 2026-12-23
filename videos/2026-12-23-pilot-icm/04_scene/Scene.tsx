import { Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import {
  Captions,
  Clapperboard,
  ListChecks,
  Mic,
  MonitorPlay,
  type LucideIcon,
} from "lucide-react";
import React from "react";

// Pilot ICM — proof of pipeline, bukan konten publik.
// Durasi = durasi voice (16.267 s, 30 fps) dibulatkan atas ke 16.4 s = 492 frame.
// Timing kartu dari Whisper (`03_cues/cues.json`); caption text = script yang
// sudah dikoreksi di stage 02, timing caption dari `captions.json`.
// Font: system font stack dicatat di sini (belum ada font berlisensi di
// `_shared/fonts` — jangan andalkan font sistem lain yang tidak tercatat).

export const VOICE_SECONDS = 16.267;
const FPS = 30;
const TOTAL_FRAMES = 492;

const msToFrame = (ms: number): number =>
  Math.min(Math.round((ms / 1000) * FPS), TOTAL_FRAMES - 1);

// Masuk kartu per section, dari `03_cues/cues.json` (Whisper).
const CARD_START_FRAMES: Record<string, number> = {
  voice: msToFrame(3700),
  transcript: msToFrame(6060),
  cues: msToFrame(8580),
  scene: msToFrame(11140),
  render: msToFrame(13680),
};

const CARDS: { id: string; number: string; label: string; Icon: LucideIcon }[] = [
  { id: "voice", number: "01", label: "Voice", Icon: Mic },
  { id: "transcript", number: "02", label: "Transcript", Icon: Captions },
  { id: "cues", number: "03", label: "Cues", Icon: ListChecks },
  { id: "scene", number: "04", label: "Scene", Icon: Clapperboard },
  { id: "render", number: "05", label: "Render", Icon: MonitorPlay },
];

// [startFrame, endFrame, teks]. Teks = koreksi ejaan stage 02; timing = Whisper.
const CAPTION_TUPLES: [number, number, string][] = [
  [msToFrame(340), msToFrame(1540), "Satu folder."],
  [msToFrame(2000), msToFrame(3340), "Lima stage."],
  [msToFrame(3700), msToFrame(5640), "Voice menentukan timing."],
  [msToFrame(6060), msToFrame(8200), "Transcript mengunci kata."],
  [msToFrame(8580), msToFrame(10740), "Cues menjadi storyboard."],
  [msToFrame(11140), msToFrame(13300), "Scene dibuat dengan Remotion."],
  [msToFrame(13680), msToFrame(15360), "Render selesai di komputer lokal."],
];

export const PilotIcmScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Section title: in 0–15, out 100–111 (≈0–0.5s / ≈3.34–3.7s, sesuai cues)
  const titleOpacity =
    interpolate(frame, [0, 15, 100, 111], [0, 1, 1, 0], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    interpolate(frame, [108, 118], [1, 0], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const caption = CAPTION_TUPLES.find(
    ([start, end]) => frame >= start && frame <= end
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#0a0f1e",
        fontFamily:
          "system-ui, 'Segoe UI', -apple-system, Roboto, 'Helvetica Neue', Arial, sans-serif",
        color: "#f5f7fa",
        overflow: "hidden",
      }}
    >
      {/* Voice track — terpisah dari visual */}
      <Audio src={staticFile("videos/2026-12-23-pilot-icm/voice.wav")} />

      {/* Track music/SFX: pilot = none (belum ada aset berlisensi jelas) */}

      {/* Title + subtitle */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "44%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: Math.min(titleOpacity, 1),
        }}
      >
        <div style={{ fontSize: 108, fontWeight: 800, letterSpacing: "-0.02em" }}>
          ICM Motion Studio
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 46,
            fontWeight: 500,
            color: "#8b93a7",
          }}
        >
          Satu folder. Lima stage.
        </div>
      </div>

      {/* Baris kartu 01–05, muncul berurutan sesuai cues */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {CARDS.map((card) => {
          const start = CARD_START_FRAMES[card.id];
          const enter = interpolate(frame, [start, start + 14], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={card.id}
              style={{
                width: 320,
                height: 170,
                opacity: enter,
                translate: `0px ${interpolate(enter, [0, 1], [44, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px`,
                backgroundColor: "#141a2b",
                border: "1px solid #232c44",
                borderRadius: 18,
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "0 24px",
                boxShadow: "0 18px 48px rgba(0, 0, 0, 0.45)",
              }}
            >
              <card.Icon size={52} color="#5b8cff" strokeWidth={1.5} />
              <div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#8b93a7",
                    marginBottom: 4,
                  }}
                >
                  {card.number}
                </div>
                <div style={{ fontSize: 34, fontWeight: 700, color: "#ffffff" }}>
                  {card.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Caption bawah */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 140,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {caption ? (
          <div
            key={CAPTION_TUPLES.indexOf(caption)}
            style={{
              maxWidth: 1200,
              textAlign: "center",
              fontSize: 40,
              fontWeight: 600,
              color: "#e8ecf5",
              opacity: interpolate(frame, [caption[0], caption[0] + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {caption[2]}
          </div>
        ) : null}
      </div>
    </div>
  );
};
