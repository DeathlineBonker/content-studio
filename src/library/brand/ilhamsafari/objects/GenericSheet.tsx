import React from "react";

/**
 * GenericSheet — lembaran template generik mengkilap (antagonis):
 * grid kartu biru-abu sengaja generik, pill, tombol, kilau gloss.
 * foldAway: 0 lembar rata, 1 melipat pergi (separuh kanan menekuk,
 * lembar menyusut berputar). gloss: intensitas kilau 0→1.
 * Render sebagai <g>, titik asal di tengah lembar.
 */
export const GenericSheet: React.FC<{foldAway?: number; gloss?: number}> = ({
  foldAway = 0,
  gloss = 0.7,
}) => {
  const f = foldAway;
  const foldX = 190 * (1 - f * 1.55); // tepi kanan menekuk ke kiri
  const skew = f * 46;
  const card = (x: number, y: number, w: number, h: number, c: string) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={c} />
      <rect x={x + 14} y={y + 14} width={w * 0.55} height={11} rx={5} fill="#FFFFFF" opacity={0.85} />
      <rect x={x + 14} y={y + 34} width={w * 0.78} height={8} rx={4} fill="#FFFFFF" opacity={0.5} />
      <rect x={x + 14} y={y + 50} width={w * 0.64} height={8} rx={4} fill="#FFFFFF" opacity={0.38} />
    </g>
  );
  return (
    <g transform={`rotate(${f * 26}) scale(${1 - f * 0.34} ${1 - f * 0.12})`}>
      <defs>
        <linearGradient id="generic-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F7FC" />
          <stop offset="1" stopColor="#DCE6F2" />
        </linearGradient>
        <linearGradient id="generic-gloss" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.75 * gloss} />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity={0.08 * gloss} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="generic-fold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B9C9DE" />
          <stop offset="1" stopColor="#E8EFF8" />
        </linearGradient>
      </defs>
      <ellipse cx={10} cy={168} rx={200} ry={22} fill="#7A6A4E" opacity={0.3 * (1 - f * 0.6)} />
      {/* badan lembar: separuh kiri tetap, separuh kanan melipat */}
      <path d={`M-190 -150 L0 -150 L0 150 L-190 150 Z`} fill="url(#generic-bg)"
        stroke="#B9C9DE" strokeWidth={3} />
      <path d={`M0 -150 L${foldX} ${-150 + skew} L${foldX} ${150 - skew} L0 150 Z`}
        fill={f > 0.04 ? "url(#generic-fold)" : "url(#generic-bg)"}
        stroke="#B9C9DE" strokeWidth={3} />
      {/* isi generik: header pill, judul, grid kartu, tombol */}
      <g opacity={1 - f * 0.55}>
        <rect x={-164} y={-128} width={104} height={26} rx={13} fill="#7C9CC4" />
        <rect x={-164} y={-88} width={250} height={24} rx={8} fill="#33507A" />
        <rect x={-164} y={-56} width={190} height={13} rx={6} fill="#8FA6C2" />
        {card(-164, -26, 148, 82, "#5B84B8")}
        {card(-2, -26, 148, 82, "#87A8CC")}
        {card(-164, 68, 148, 62, "#A9BED8")}
        <rect x={-2} y={68} width={148} height={62} rx={10} fill="#33507A" />
        <rect x={34} y={90} width={76} height={18} rx={9} fill="#FFFFFF" opacity={0.9} />
      </g>
      {/* garis lipatan tengah */}
      <line x1={0} y1={-150} x2={0} y2={150} stroke="#8FA6C2" strokeWidth={3}
        strokeDasharray="10 8" opacity={0.35 + f * 0.65} />
      {/* kilau gloss menyapu */}
      <path d={`M-190 -150 L-40 -150 L-150 150 L-190 150 Z`} fill="url(#generic-gloss)" />
      <path d={`M-20 -150 L${foldX} ${-150 + skew} L${foldX - 60} ${150 - skew} L-110 150 Z`}
        fill="url(#generic-gloss)" opacity={0.6} />
    </g>
  );
};
