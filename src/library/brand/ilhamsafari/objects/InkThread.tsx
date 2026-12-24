import React from "react";
import {colors} from "../tokens";

/**
 * InkThread — gelombang suara keluar dari mesin sebagai benang tinta soot
 * yang naik ke permukaan kertas dan menulis baris transcript mengikuti
 * kata, lalu berhenti menandai lipatan pertama.
 * progress: benang naik 0→1. write: baris tertulis 0→1.
 * fade: memudar saat kertas melipat jadi panggung.
 * Render sebagai <g> dalam koordinat dunia scene.
 */
// Tiga baris tinta tulisan tangan (goresan, BUKAN teks transcript:
// teks yang sama dengan caption dilarang menduplikasi caption).
const INK_ROWS = [
  "M716 452 q26 -16 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0",
  "M716 512 q26 -16 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0",
  "M716 572 q26 -16 52 0 t52 0 t52 0 t52 0 t52 0 t52 0",
];

export const InkThread: React.FC<{
  progress?: number;
  write?: number;
  fade?: number;
}> = ({progress = 1, write = 1, fade = 1}) => {
  const threadLen = 1150;
  const waveAmp = 26;
  const bars = Array.from({length: 26}, (_, i) => {
    const h = 18 + Math.abs(Math.sin(i * 1.7)) * 104 * (0.35 + progress * 0.65);
    return {x: 470 + i * 17, h};
  });
  return (
    <g opacity={fade}>
      <defs>
        <linearGradient id="ink-thread" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={colors.sage} />
          <stop offset="0.45" stopColor="#3A3630" />
          <stop offset="1" stopColor={colors.soot} />
        </linearGradient>
      </defs>

      {/* gelombang suara di mulut mesin */}
      <g opacity={progress}>
        {bars.map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={905 - b.h / 2}
            width={8}
            height={b.h}
            rx={4}
            fill={i % 5 === 0 ? "#A9C6B0" : "#7C9282"}
            opacity={0.55 + (i % 3) * 0.18}
          />
        ))}
      </g>

      {/* benang tinta naik berliku ke kertas */}
      <path
        d="M690 880 C 640 760, 780 700, 720 600 C 672 520, 590 500, 612 470 C 640 446, 684 444, 716 452"
        fill="none"
        stroke="#7C9282" opacity={0.4}
        strokeWidth={22}
        strokeLinecap="round"
        strokeDasharray={threadLen}
        strokeDashoffset={threadLen * (1 - progress)}
      />
      <path
        d="M690 880 C 640 760, 780 700, 720 600 C 672 520, 590 500, 612 470 C 640 446, 684 444, 716 452"
        fill="none"
        stroke={colors.soot}
        strokeWidth={11}
        strokeLinecap="round"
        strokeDasharray={threadLen}
        strokeDashoffset={threadLen * (1 - progress)}
        opacity={0.65}
      />
      {/* tetes tinta di ujung benang */}
      <circle cx={716} cy={452} r={14 * progress} fill={colors.soot} />
      <circle cx={713} cy={448} r={3 * progress} fill="#6E675C" />

      {/* baris tinta tertulis di kertas: goresan kata demi kata,
          tanpa huruf transcript (caption membawa teksnya) */}
      {INK_ROWS.map((d, li) => {
        const local = Math.max(0, Math.min(1, write * 3 - li));
        return (
          <g key={li} opacity={local > 0 ? 1 : 0}>
            <path d={d} fill="none" stroke={colors.soot} strokeWidth={7}
              strokeLinecap="round" pathLength={100}
              strokeDasharray="100" strokeDashoffset={100 * (1 - local)} opacity={0.88} />
            <path d={d} fill="none" stroke="#6E675C" strokeWidth={2.4}
              strokeLinecap="round" pathLength={100} transform="translate(0 5)"
              strokeDasharray="100" strokeDashoffset={100 * (1 - local)} opacity={0.5} />
            {/* titik tinta di ujung goresan yang sedang menulis */}
            {local > 0 && local < 1 ? (
              <circle cx={716 + local * (li === 2 ? 312 : 416)} cy={452 + li * 60}
                r={8} fill={colors.soot} />
            ) : null}
          </g>
        );
      })}

      {/* tanda lipatan pertama: garis putus + takik tinta */}
      <g opacity={Math.max(0, write * 3 - 2)}>
        <line x1={680} y1={648} x2={1200} y2={648} stroke={colors.graphite} strokeWidth={2.4} strokeDasharray="12 10" opacity={0.75} />
        <path d="M1200 648 l-26 -12 M1200 648 l-26 12" stroke={colors.soot} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/**
 * DirectionLine — garis arah sage yang digambar tangan melintasi kertas,
 * menjadi rel cahaya untuk mesin. draw: tergambar 0→1 (ujung mengikuti
 * pensil), glow: rel menyala, fade: memudar jadi hairline di closing.
 * Koordinat dunia scene, sama dengan jalur pensil tangan.
 */
export const DIRECTION_PATH =
  "M420 660 C 700 600, 900 640, 1150 575 S 1480 520, 1620 545";
export const DirectionLine: React.FC<{
  draw?: number; glow?: number; fade?: number;
}> = ({draw = 1, glow = 0, fade = 0}) => (
  <g opacity={1 - fade * 0.94}>
    <path d={DIRECTION_PATH} fill="none" stroke="#A9C6B0"
      strokeWidth={17 - fade * 10} strokeLinecap="round" pathLength={100}
      strokeDasharray={100} strokeDashoffset={100 * (1 - draw)}
      opacity={0.16 + glow * 0.4} />
    <path d={DIRECTION_PATH} fill="none" stroke={colors.sage}
      strokeWidth={7 - fade * 4.2} strokeLinecap="round" pathLength={100}
      strokeDasharray={100} strokeDashoffset={100 * (1 - draw)} />
    {/* bekas pensil tipis di bawah garis sage */}
    <path d={DIRECTION_PATH} fill="none" stroke="#8B8272"
      strokeWidth={2.4} strokeLinecap="round" pathLength={100}
      strokeDasharray={100} strokeDashoffset={100 * (1 - draw)}
      opacity={0.4 * (1 - fade)} transform="translate(0 7)" />
  </g>
);
