import React from "react";
import {colors} from "../tokens";

/**
 * FoldStage — kertas bertinta yang sama melipat dirinya menjadi panggung
 * mini berlapis di atas meja: lantai kertas, dua sayap lipat, backdrop
 * lengkung, proscenium, dan dunia kecil hidup di dalamnya (meja mini,
 * lampu mesin, pohon kertas). fold: 0 lembar rata, 1 panggung berdiri.
 * Render sebagai <g> berpusat di dasar panggung (0,0).
 */
export const FoldStage: React.FC<{fold?: number; glow?: number}> = ({
  fold = 1,
  glow = 1,
}) => {
  const f = fold;
  const wing = f * 210;
  const backH = f * 430;
  return (
    <g>
      <defs>
        <linearGradient id="stage-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8F3E6" />
          <stop offset="1" stopColor="#E3D7BC" />
        </linearGradient>
        <linearGradient id="stage-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B2A24" />
          <stop offset="0.7" stopColor="#1E1D19" />
          <stop offset="1" stopColor="#141311" />
        </linearGradient>
        <linearGradient id="stage-wing-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E9DFC8" />
          <stop offset="1" stopColor="#FBF7EC" />
        </linearGradient>
        <linearGradient id="stage-wing-r" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FBF7EC" />
          <stop offset="1" stopColor="#DFD2B4" />
        </linearGradient>
        <radialGradient id="stage-glow" cx="0.5" cy="0.42" r="0.55">
          <stop offset="0" stopColor="#FFE9BE" stopOpacity={0.5 * glow * f} />
          <stop offset="1" stopColor="#FFE9BE" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* bayangan panggung di meja */}
      <ellipse cx={10} cy={26} rx={430} ry={46} fill="#7A6A4E" opacity={0.26} />
      <ellipse cx={4} cy={18} rx={380} ry={34} fill="#5E5138" opacity={0.5} />

      {/* lembar rata (keadaan sebelum melipat) */}
      <g opacity={1 - f * 0.92} transform={`rotate(${-1.1 + f * 1.1} 0 -150) translate(0 ${f * 120}) scale(1 ${1 - f * 0.55})`}>
        <rect x={-392} y={-322} width={800} height={360} fill="#E7DEC9" opacity={0.7} />
        <rect x={-400} y={-330} width={800} height={360} fill="#F7F1E0" stroke="#CBB98F" strokeWidth={2} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={-340} y1={-244 + i * 52} x2={-340 + 520 - i * 46} y2={-244 + i * 52} stroke="#8B8272" strokeWidth={4} strokeLinecap="round" opacity={0.35} />
        ))}
        <line x1={-356} y1={-330} x2={-356} y2={30} stroke="#C9B98F" strokeWidth={3} />
        <line x1={-400} y1={-288} x2={400} y2={-288} stroke="#3F5244" strokeWidth={4} opacity={0.55} />
        <path d="M400 -330 L400 -238 L308 -330 Z" fill="#E3D7BC" stroke="#C9B98F" strokeWidth={2} />
        <circle cx={252} cy={-96} r={34} fill="none" stroke="#C4A97E" strokeWidth={6} opacity={0.3} />
        <rect x={-372} y={-318} width={64} height={20} rx={4} fill="#C9A35F" opacity={0.85} transform="rotate(-4 -340 -308)" />
        <line x1={-400} y1={-165} x2={400} y2={-165} stroke="#B7A888" strokeWidth={3} strokeDasharray="14 10" opacity={0.7} /><line x1={0} y1={-330} x2={0} y2={30} stroke="#B7A888" strokeWidth={3} strokeDasharray="14 10" opacity={0.55} /><circle cx={286} cy={-52} r={42} fill="none" stroke="#3F5244" strokeWidth={5} opacity={0.35} />
        <circle cx={286} cy={-52} r={30} fill="none" stroke="#3F5244" strokeWidth={2.4} opacity={0.3} />
      </g>

      {/* backdrop lengkung gelap: ruang mesin di dalam panggung */}
      <path
        d={`M-330 0 L-330 ${-backH + 120} Q0 ${-backH - 90} 330 ${-backH + 120} L330 0 Z`}
        fill="url(#stage-back)"
        opacity={f}
      />
      {/* bintang/lampu kecil di backdrop */}
      {[
        [-220, -330], [-90, -392], [60, -360], [190, -318], [-160, -250], [130, -238], [0, -286],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y * f} r={i % 3 === 0 ? 5 : 3.2} fill="#A9C6B0" opacity={0.75 * f * glow} />
      ))}
      <ellipse cx={0} cy={-190 * f} rx={330} ry={240} fill="url(#stage-glow)" />

      {/* dunia mini di dalam: meja kecil, lampu, pohon kertas, roda gigi */}
      <g opacity={f} transform={`translate(0 ${-6 * f})`}>
        <rect x={-190} y={-86} width={380} height={16} rx={3} fill="#EFE6D2" />
        <rect x={-168} y={-70} width={18} height={70} fill="#C9B98F" />
        <rect x={150} y={-70} width={18} height={70} fill="#C9B98F" />
        {/* lampu meja mini */}
        <path d="M-128 -86 L-104 -168 L-76 -86" fill="none" stroke="#C9A35F" strokeWidth={9} strokeLinecap="round" />
        <path d="M-138 -168 L-66 -168 L-82 -202 L-122 -202 Z" fill="#3F5244" />
        <circle cx={-102} cy={-160} r={44} fill="url(#stage-glow)" />
        <circle cx={-102} cy={-160} r={9} fill="#FFE9BE" opacity={glow} />
        {/* pohon kertas */}
        <path d="M96 -86 Q104 -140 92 -186" fill="none" stroke="#8A6A3C" strokeWidth={9} strokeLinecap="round" />
        <circle cx={92} cy={-214} r={46} fill="#4C6353" />
        <circle cx={60} cy={-188} r={32} fill="#5D7763" />
        <circle cx={126} cy={-190} r={30} fill="#3F5244" />
        <circle cx={80} cy={-226} r={7} fill="#A9C6B0" opacity={0.9} />
        <circle cx={112} cy={-202} r={6} fill="#A9C6B0" opacity={0.8} />
        {/* roda gigi kuningan */}
        <circle cx={8} cy={-138} r={40} fill="none" stroke="#C9A35F" strokeWidth={14} strokeDasharray="11 9" />
        <circle cx={8} cy={-138} r={13} fill="#8A6A3C" />
        {/* plat mini di meja dalam */}
        <rect x={-34} y={-124} width={52} height={38} fill="#F6F0E1" stroke="#C9B98F" strokeWidth={2} />
      </g>

      {/* sayap lipat kiri/kanan (lapisan kertas) */}
      <path
        d={`M-330 0 L${-330 - wing * 0.42} ${-wing * 0.24} L${-330 - wing * 0.42} ${-backH * 0.86} L-330 ${-backH * 0.98} Z`}
        fill="url(#stage-wing-l)"
        opacity={f}
      />
      <path
        d={`M330 0 L${330 + wing * 0.42} ${-wing * 0.24} L${330 + wing * 0.42} ${-backH * 0.86} L330 ${-backH * 0.98} Z`}
        fill="url(#stage-wing-r)"
        opacity={f}
      />
      {/* garis lipatan + lapisan kedua */}
      <line x1={-330} y1={0} x2={-330} y2={-backH * 0.98} stroke="#B7A888" strokeWidth={3} opacity={f} />
      <line x1={330} y1={0} x2={330} y2={-backH * 0.98} stroke="#B7A888" strokeWidth={3} opacity={f} />
      <path
        d={`M-330 ${-backH * 0.98} Q0 ${-backH - 96} 330 ${-backH * 0.98} L330 ${-backH * 0.98 + 34} Q0 ${-backH - 58} -330 ${-backH * 0.98 + 34} Z`}
        fill="#F3ECDB"
        opacity={f}
      />

      {/* lantai panggung berperspektif + tepi depan */}
      <path d="M-430 34 L-330 0 L330 0 L430 34 L398 66 L-398 66 Z" fill="url(#stage-floor)" />
      <path d="M-398 66 L398 66 L398 84 L-398 84 Z" fill="#C9B98F" />
      <line x1={-330} y1={0} x2={330} y2={0} stroke={colors.sage} strokeWidth={3} opacity={0.55 * f} />
      {/* bekas tinta di lantai: kertas yang sama */}
      {[0, 1, 2].map((i) => (
        <line key={i} x1={-260 + i * 30} y1={22 + i * 13} x2={120 - i * 40} y2={22 + i * 13} stroke="#8B8272" strokeWidth={4} strokeLinecap="round" opacity={0.4} />
      ))}
    </g>
  );
};
