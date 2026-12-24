import React from "react";
import {colors, typography} from "../tokens";

/**
 * EmbossPlate — plat IS emboss fisik: kertas tebal tertekan, tepi bevel,
 * monogram timbul dengan highlight/shadow tonal, bayangan kontak.
 * Hanya SATU plat dalam satu scene. press: 0 melayang, 1 tertekan rata.
 * Render sebagai <g> berpusat di (0,0).
 */
export const EmbossPlate: React.FC<{size?: number; press?: number}> = ({
  size = 200,
  press = 1,
}) => {
  const s = size;
  const lift = (1 - press) * 48;
  return (
    <g transform={`translate(0 ${-lift})`}>
      <defs>
        <linearGradient id="plate-face" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#FDFAF1" />
          <stop offset="0.6" stopColor="#F6F0E1" />
          <stop offset="1" stopColor="#EAE0C9" />
        </linearGradient>
        <linearGradient id="plate-bevel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFDF6" />
          <stop offset="0.5" stopColor="#D9CBA9" />
          <stop offset="1" stopColor="#B4A17E" />
        </linearGradient>
      </defs>
      {/* bayangan kontak */}
      <ellipse cx={6} cy={s * 0.56 + lift} rx={s * (0.66 - press * 0.14)} ry={s * (0.17 - press * 0.05)} fill="#7A6A4E" opacity={0.2 + press * 0.22} />
      <ellipse cx={3} cy={s * 0.54 + lift} rx={s * 0.5} ry={s * 0.09} fill="#5E5138" opacity={0.3 - press * 0.08} />
      {/* badan plat + bevel */}
      <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={6} fill="url(#plate-bevel)" />
      <rect x={-s / 2 + 7} y={-s / 2 + 7} width={s - 14} height={s - 14} rx={4} fill="url(#plate-face)" />
      {/* garis tekan dalam */}
      <rect x={-s / 2 + 14 + press * 10} y={-s / 2 + 14 + press * 10} width={s - 28 - press * 20} height={s - 28 - press * 20} fill="none" stroke="#C9B98F" strokeWidth={2 + press * 3} opacity={0.45 + press * 0.5} />
      <rect x={-s / 2 + 6} y={-s / 2 + 6} width={s - 12} height={s - 12} fill="none" stroke={colors.sage} strokeWidth={3} opacity={press * 0.55} />
      <rect x={-s / 2 + 23} y={-s / 2 + 23} width={s - 46} height={s - 46} fill="none" stroke="#FFFDF4" strokeWidth={1.6} opacity={0.8} />
      {/* monogram IS emboss: shadow bawah, highlight atas, muka soot */}
      <text x={2.5} y={s * 0.19 + 3} textAnchor="middle" fontFamily={typography.display} fontSize={s * 0.52} fill="#B9A67F" opacity={0.85}>
        IS
      </text>
      <text x={-2} y={s * 0.19 - 2.5} textAnchor="middle" fontFamily={typography.display} fontSize={s * 0.52} fill="#FFFDF6">
        IS
      </text>
      <text x={0} y={s * 0.19} textAnchor="middle" fontFamily={typography.display} fontSize={s * 0.52} fill={colors.soot}>
        IS
      </text>
      {/* serat + titik sage kecil di sudut: tanda tangan plat */}
      <circle cx={s / 2 - 34} cy={s / 2 - 34} r={5} fill={colors.sage} opacity={0.85} />
    </g>
  );
};
