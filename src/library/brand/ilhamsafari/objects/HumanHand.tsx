import React from "react";
import {colors} from "../tokens";

/**
 * HumanHand — tangan manusia stylized editorial (bukan likeness, bukan
 * clipart): manset sage, telapak berlapis tonal, empat jari + ibu jari
 * dengan ruas, kuku, dan bayangan sisi. Jari menunjuk ke bawah-kiri;
 * pergelangan keluar ke kanan-atas. curl: 0 jari lurus menunjuk,
 * 1 jari menggenggam/menahan. pencil: pensil sage di antara jari.
 * Render sebagai <g>; titik asal di ujung jari telunjuk.
 */
const Finger: React.FC<{
  x: number;
  y: number;
  len: number;
  w: number;
  rot: number;
  curl: number;
  shade: string;
}> = ({x, y, len, w, rot, curl, shade}) => {
  const bend = curl * 54;
  const l1 = len * 0.46;
  const l2 = len * 0.34;
  const l3 = len * 0.24;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {/* ruas pangkal */}
      <path
        d={`M${-w / 2} 0 L${-w / 2 + 2} ${l1} Q0 ${l1 + w * 0.32} ${w / 2 - 2} ${l1} L${w / 2} 0 Q0 ${-w * 0.3} ${-w / 2} 0 Z`}
        fill="url(#hand-skin)"
      />
      <path d={`M${w * 0.16} 2 L${w * 0.3} ${l1 - 4}`} stroke={shade} strokeWidth={w * 0.3} strokeLinecap="round" opacity={0.35} />
      <g transform={`translate(0 ${l1}) rotate(${bend})`}>
        <path
          d={`M${-w * 0.46} 0 L${-w * 0.42} ${l2} Q0 ${l2 + w * 0.3} ${w * 0.42} ${l2} L${w * 0.46} 0 Q0 ${-w * 0.26} ${-w * 0.46} 0 Z`}
          fill="url(#hand-skin)"
        />
        <path d={`M${-w * 0.4} 3 Q0 ${9} ${w * 0.4} 3`} fill="none" stroke="#9A6B48" strokeWidth={2.4} opacity={0.55} />
        <g transform={`translate(0 ${l2}) rotate(${bend * 0.9})`}>
          <path
            d={`M${-w * 0.42} 0 L${-w * 0.36} ${l3 - w * 0.3} Q0 ${l3 + w * 0.24} ${w * 0.36} ${l3 - w * 0.3} L${w * 0.42} 0 Q0 ${-w * 0.24} ${-w * 0.42} 0 Z`}
            fill="url(#hand-skin)"
          />
          <path d={`M${-w * 0.36} 3 Q0 ${8} ${w * 0.36} 3`} fill="none" stroke="#9A6B48" strokeWidth={2.2} opacity={0.5} />
          {/* kuku */}
          <ellipse cx={0} cy={l3 - w * 0.34} rx={w * 0.27} ry={w * 0.34} fill="#EAD9C4" opacity={0.92} />
          <ellipse cx={-w * 0.08} cy={l3 - w * 0.44} rx={w * 0.12} ry={w * 0.16} fill="#F7EDDC" opacity={0.9} />
        </g>
      </g>
    </g>
  );
};

export const HumanHand: React.FC<{curl?: number; pencil?: boolean; pose?: string}> = ({
  curl = 0.3,
  pencil = false,
  pose = 'hold',
}) => {
  const fc = pose === 'point' ? [1.25, 1.1, 0.95, 0.08] : pose === 'open' ? [0.25, 0.18, 0.15, 0.12] : pose === 'push' ? [0.7, 0.6, 0.55, 0.5] : [1.15, 1, 0.92, 0.78];
  return (
  <g>
    <defs>
      <linearGradient id="hand-skin" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0" stopColor="#E3BC96" />
        <stop offset="0.55" stopColor="#D2A276" />
        <stop offset="1" stopColor="#B07E55" />
      </linearGradient>
      <linearGradient id="hand-palm" x1="0" y1="0" x2="0.9" y2="1">
        <stop offset="0" stopColor="#E7C29C" />
        <stop offset="0.6" stopColor="#D6A87C" />
        <stop offset="1" stopColor="#AC7A50" />
      </linearGradient>
      <linearGradient id="hand-sleeve" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4C6353" />
        <stop offset="1" stopColor={colors.sage} />
      </linearGradient>
    </defs>

    {/* bayangan lembut di kertas */}
    <ellipse cx={40} cy={86} rx={215} ry={44} fill="#7A6A4E" opacity={0.22} transform="rotate(-14 40 86)" />

    {/* lengan + manset sage keluar frame kanan-atas */}
    <path d="M228 -164 L438 -374 L534 -278 L324 -68 Z" fill="url(#hand-sleeve)" />
    <path d="M228 -164 L438 -374 L482 -330 L272 -120 Z" fill="#5D7763" opacity={0.6} />
    <path d="M300 -210 L396 -114 M344 -254 L440 -158" stroke="#33463A" strokeWidth={5} opacity={0.45} />
    <path d="M196 -196 L342 -52 L296 -8 L150 -152 Z" fill="#F1EAD9" />
    <path d="M196 -196 L342 -52 L322 -32 L176 -176 Z" fill="#DCD0B6" />
    <path d="M228 -164 L356 -36" stroke="#B7A888" strokeWidth={5} opacity={0.7} />

    {/* pergelangan */}
    <path d="M150 -168 Q214 -108 196 -34 Q186 26 128 44 L36 8 Q-6 -70 44 -128 Q92 -178 150 -168 Z" fill="url(#hand-palm)" />

    {/* telapak / punggung tangan */}
    <path
      d="M-104 -20 Q-116 52 -66 92 Q-8 134 76 120 Q152 106 180 38 Q194 -22 158 -76 Q112 -112 28 -114 Q-80 -112 -104 -20 Z"
      fill="url(#hand-palm)"
    />
    {/* shading sisi + buku jari */}
    <path d="M96 -128 Q168 -70 178 30 Q196 -34 150 -92 Q128 -120 96 -128 Z" fill="#9A6B48" opacity={0.34} />
    <path d="M-84 30 Q-40 96 44 112 Q-20 128 -64 84 Q-92 58 -84 30 Z" fill="#9A6B48" opacity={0.26} />
    {[-52, 6, 62, 112].map((x) => (
      <ellipse key={x} cx={x} cy={104} rx={24} ry={15} fill="#EBC79F" opacity={0.55} />
    ))}
    {/* urat / lipatan punggung tangan */}
    <path d="M-30 -96 Q10 -30 4 66" fill="none" stroke="#A97A52" strokeWidth={3} opacity={0.4} />
    <path d="M52 -104 Q78 -34 66 58" fill="none" stroke="#A97A52" strokeWidth={3} opacity={0.35} />

    {/* jari: kelingking → telunjuk, menunjuk bawah-kiri */}
    <Finger x={118} y={96} len={148} w={40} rot={14} curl={curl * fc[0]} shade="#9A6B48" />
    <Finger x={62} y={112} len={196} w={46} rot={6} curl={curl * fc[1]} shade="#9A6B48" />
    <Finger x={4} y={118} len={216} w={48} rot={-3} curl={curl * fc[2]} shade="#9A6B48" />
    <Finger x={-56} y={110} len={204} w={47} rot={-13} curl={curl * fc[3]} shade="#9A6B48" />

    {/* pensil sage panjang di depan jari: ujung grafit di (-69,301),
        titik kontak yang dipakai scene untuk garis/takik/plat */}
    {pencil ? (
      <g>
        <ellipse cx={-66} cy={306} rx={30} ry={8} fill="#7A6A4E" opacity={0.35} />
        <g transform="translate(-20 20) rotate(10)">
          <rect x={-11} y={-210} width={22} height={400} fill={colors.sage} />
          <rect x={-11} y={-210} width={7} height={400} fill="#5D7763" />
          <rect x={5} y={-210} width={6} height={400} fill="#2E3E33" opacity={0.55} />
          <path d="M-11 190 L0 285 L11 190 Z" fill="#E8D3AC" />
          <path d="M-4.2 258 L0 285 L4.2 258 Z" fill={colors.soot} />
          <rect x={-11} y={-238} width={22} height={28} fill="#B08D57" />
          <rect x={-11} y={-238} width={22} height={7} fill="#EAD096" />
        </g>
      </g>
    ) : null}

    {/* ibu jari di sisi kiri telapak */}
    <g transform={`translate(-92 42) rotate(${-38 - curl * 16})`}>
      <path d="M-26 0 L-22 92 Q0 116 22 92 L26 0 Q0 -22 -26 0 Z" fill="url(#hand-skin)" />
      <path d="M10 6 L16 84" stroke="#9A6B48" strokeWidth={13} strokeLinecap="round" opacity={0.3} />
      <g transform={`translate(0 92) rotate(${curl * 30})`}>
        <path d="M-22 0 L-17 62 Q0 84 17 62 L22 0 Q0 -18 -22 0 Z" fill="url(#hand-skin)" />
        <ellipse cx={0} cy={52} rx={12} ry={16} fill="#EAD9C4" opacity={0.92} />
      </g>
    </g>
  </g>
);
};
