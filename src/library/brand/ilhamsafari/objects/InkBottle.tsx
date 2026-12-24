import React from "react";
import {colors} from "../tokens";

/**
 * InkBottle — botol tinta kaca soot di meja: badan faceted, leher,
 * permukaan tinta, highlight kaca, label kertas kecil.
 * level: tinggi tinta 0→1. dip: riple permukaan saat pena celup 0→1.
 * Render sebagai <g>, titik asal di tengah dasar botol.
 */
export const InkBottle: React.FC<{level?: number; dip?: number}> = ({
  level = 0.72,
  dip = 0,
}) => {
  const inkY = -46 - level * 74;
  return (
    <g>
      <defs>
        <linearGradient id="bottle-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3A382F" />
          <stop offset="0.32" stopColor="#5A5546" />
          <stop offset="0.55" stopColor="#2B2A24" />
          <stop offset="1" stopColor="#171613" />
        </linearGradient>
        <linearGradient id="bottle-ink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#33302A" />
          <stop offset="1" stopColor="#0E0D0C" />
        </linearGradient>
      </defs>
      <ellipse cx={6} cy={10} rx={92} ry={16} fill="#7A6A4E" opacity={0.34} />
      <ellipse cx={2} cy={6} rx={76} ry={11} fill="#5E5138" opacity={0.4} />
      {/* badan faceted */}
      <path d="M-72 0 L-80 -108 Q-80 -132 -52 -142 L-30 -150 L-30 -186 L30 -186 L30 -150 L52 -142 Q80 -132 80 -108 L72 0 Q0 14 -72 0 Z"
        fill="url(#bottle-glass)" />
      {/* tinta di dalam */}
      <path d={`M-66 -4 L-72 ${inkY} Q0 ${inkY - 12} 72 ${inkY} L66 -4 Q0 8 -66 -4 Z`}
        fill="url(#bottle-ink)" opacity={0.92} />
      {/* permukaan tinta + riple celup */}
      <ellipse cx={0} cy={inkY - 4} rx={70} ry={10} fill="#454138" opacity={0.9} />
      <ellipse cx={0} cy={inkY - 4 - dip * 10} rx={16 + dip * 58} ry={3 + dip * 13}
        fill="none" stroke="#A9C6B0" strokeWidth={3 + dip * 3} opacity={dip} />
      <ellipse cx={0} cy={inkY - 4 - dip * 10} rx={8 + dip * 34} ry={2 + dip * 8}
        fill="none" stroke="#EAF3EC" strokeWidth={2.4 + dip * 2} opacity={dip} />
      {/* percik tinta naik saat dip */}
      {[-38, -14, 16, 40].map((x, i) => (
        <circle key={x} cx={x} cy={inkY - 18 - dip * (34 + i * 9)} r={3 + dip * 4}
          fill="#2B2A24" opacity={dip * 0.9} />
      ))}
      {/* facet kaca + highlight */}
      <path d="M-72 0 L-80 -108 Q-80 -132 -52 -142 L-38 -146 L-44 2 Z" fill="#8A8474" opacity={0.35} />
      <path d="M-56 -128 Q-62 -60 -54 -8" fill="none" stroke="#F4EEDC" strokeWidth={9}
        strokeLinecap="round" opacity={0.5} />
      <path d="M52 -136 Q66 -80 58 -16" fill="none" stroke="#CFC9B8" strokeWidth={5}
        strokeLinecap="round" opacity={0.3} />
      {/* leher + bibir botol */}
      <rect x={-34} y={-196} width={68} height={16} rx={6} fill="#454138" />
      <rect x={-34} y={-196} width={68} height={6} rx={3} fill="#8A8474" opacity={0.8} />
      <ellipse cx={0} cy={-196} rx={27} ry={6} fill="#0E0D0C" />
      <ellipse cx={0} cy={-197} rx={18} ry={3.6} fill="#33302A" />
      {/* tetes tinta di bibir */}
      <path d="M24 -192 Q32 -172 26 -156 Q18 -172 24 -192 Z" fill={colors.soot} opacity={0.9} />
      {/* label kertas */}
      <g transform="rotate(-2)">
        <rect x={-44} y={-96} width={88} height={62} fill="#F6F0E1" stroke="#D8CCB2" strokeWidth={2} />
        <rect x={-44} y={-96} width={88} height={12} fill={colors.sage} opacity={0.9} />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={-32} y1={-68 + i * 14} x2={32 - i * 12} y2={-68 + i * 14}
            stroke="#A99B7E" strokeWidth={3.4} strokeLinecap="round" opacity={0.7} />
        ))}
      </g>
      {/* tutup kuningan tergeletak di samping */}
      <g transform="translate(104 -6) rotate(14)">
        <ellipse cx={0} cy={8} rx={34} ry={8} fill="#7A6A4E" opacity={0.3} />
        <path d="M-30 6 L-24 -22 Q0 -32 24 -22 L30 6 Q0 14 -30 6 Z" fill="#C9A35F" />
        <path d="M-24 -22 Q0 -32 24 -22 L22 -14 Q0 -23 -22 -14 Z" fill="#EAD096" />
        {[-16, -6, 4, 14].map((x) => (
          <line key={x} x1={x} y1={-18} x2={x + 3} y2={4} stroke="#8A6A3C" strokeWidth={3} opacity={0.7} />
        ))}
      </g>
    </g>
  );
};
