import React from "react";
import {colors} from "../tokens";

/**
 * LivingDesk — satu meja kertas arsip hangat yang hidup sepanjang video.
 * Permukaan kertas bertekstur (serat deterministik + grain), tepi panel
 * terangkat, dan ruang mesin gelap di bawah meja dengan lampu sage.
 * Render sebagai <g> di dalam <svg viewBox="0 0 1920 1080">.
 * panelOpen: 0 panel rata, 1 panel terangkat membuka ruang mesin.
 * machineGlow: 0 mesin tidur, 1 lampu mesin menyala penuh.
 */
const fiber = (i: number) => {
  const x = ((i * 137.5) % 1780) + 70;
  const y = ((i * 89.3) % 700) + 90;
  const len = 14 + ((i * 37) % 46);
  const ang = ((i * 53) % 40) - 20;
  return {x, y, len, ang, o: 0.05 + ((i * 29) % 10) / 90};
};

export const LivingDesk: React.FC<{
  panelOpen?: number;
  machineGlow?: number;
}> = ({panelOpen = 0, machineGlow = 0}) => {
  const lift = panelOpen * 150;
  const glow = 0.15 + machineGlow * 0.85;
  return (
    <g>
      <defs>
        <linearGradient id="desk-paper" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#FCFAF4" />
          <stop offset="0.55" stopColor={colors.paper} />
          <stop offset="1" stopColor="#EFE8DA" />
        </linearGradient>
        <linearGradient id="desk-under" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#26241F" />
          <stop offset="0.4" stopColor={colors.dark} />
          <stop offset="1" stopColor="#100F0D" />
        </linearGradient>
        <linearGradient id="desk-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F2E7" />
          <stop offset="1" stopColor="#E4DAC6" />
        </linearGradient>
        <radialGradient id="desk-lightpool" cx="0.42" cy="0.34" r="0.75">
          <stop offset="0" stopColor="#FFF6E2" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#FFF6E2" stopOpacity="0.12" />
          <stop offset="1" stopColor="#FFF6E2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="desk-machineglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#9DB8A4" stopOpacity={0.55 * glow} />
          <stop offset="1" stopColor="#9DB8A4" stopOpacity="0" />
        </radialGradient>
        <filter id="desk-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.06 0" />
          <feComposite operator="over" in2="SourceGraphic" />
        </filter>
      </defs>

      {/* ruang di sekeliling meja: linen gelap hangat, bukan void */}
      <rect x={-400} y={-300} width={2720} height={1680} fill="#E9E1D0" />
      <rect x={-400} y={-300} width={2720} height={1680} fill="url(#desk-lightpool)" />

      {/* bayangan meja di lantai */}
      <ellipse cx={960} cy={1015} rx={900} ry={70} fill="#8A7B62" opacity={0.35} />
      <ellipse cx={960} cy={1005} rx={820} ry={52} fill="#6E6049" opacity={0.3} />

      {/* ruang mesin di bawah meja */}
      <g>
        <rect x={90} y={800} width={1740} height={220} fill="url(#desk-under)" />
        {/* rangka + pipa + roda gigi siluet */}
        <rect x={90} y={800} width={1740} height={10} fill="#3A372E" />
        {[240, 620, 1180, 1560].map((x) => (
          <rect key={x} x={x} y={810} width={14} height={210} fill="#2C2A24" />
        ))}
        <path d="M120 960 H1800" stroke="#35322A" strokeWidth={16} strokeLinecap="round" />
        <path d="M120 960 H1800" stroke="#454136" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        {[360, 900, 1420].map((cx, i) => (
          <g key={cx} opacity={0.85}>
            <circle cx={cx} cy={905} r={44 - i * 6} fill="none" stroke="#3E3B31" strokeWidth={13} strokeDasharray="10 8" />
            <circle cx={cx} cy={905} r={12} fill="#4A463A" />
          </g>
        ))}
        {/* lampu sage mesin */}
        {[300, 540, 780, 1020, 1260, 1500, 1700].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={845} r={34} fill="url(#desk-machineglow)" />
            <circle cx={x} cy={845} r={7} fill={machineGlow > i / 7 ? "#A9C6B0" : "#3E4A40"} />
            <circle cx={x - 2} cy={842} r={2.4} fill="#EAF3EC" opacity={glow} />
          </g>
        ))}
        <rect x={90} y={800} width={1740} height={220} fill="url(#desk-machineglow)" opacity={0.5} />
      </g>

      {/* penutup depan meja: mesin tersembunyi sampai panel terangkat */}
      <g transform={`translate(0 ${panelOpen * 205})`} opacity={1 - panelOpen * 0.25}>
        <rect x={90} y={800} width={1740} height={220} fill="#EFE8DA" />
        <rect x={90} y={800} width={1740} height={14} fill="#D8CCB2" />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={160} y1={860 + i * 52} x2={1760} y2={860 + i * 52} stroke="#D8CCB2" strokeWidth={3} />
        ))}
        <rect x={880} y={828} width={160} height={16} rx={8} fill="#C9A35F" opacity={0.9} />
      </g>

      {/* lembar-lembar kertas bertumpuk di bawah permukaan utama */}
      <g transform="rotate(-1.1 960 500)">
        <rect x={118} y={128} width={1700} height={700} fill="#E7DEC9" />
      </g>
      <g transform="rotate(0.7 960 500)">
        <rect x={104} y={112} width={1712} height={706} fill="#F1EAD9" />
      </g>

      {/* permukaan meja utama */}
      <g filter="url(#desk-grain)">
        <rect x={90} y={96} width={1740} height={724} fill="url(#desk-paper)" />
      </g>
      <rect x={90} y={96} width={1740} height={724} fill="url(#desk-lightpool)" />
      {/* serat kertas */}
      {Array.from({length: 90}, (_, i) => {
        const f = fiber(i);
        return (
          <line
            key={i}
            x1={f.x}
            y1={f.y}
            x2={f.x + f.len}
            y2={f.y + f.ang / 4}
            stroke="#B9A888"
            strokeWidth={1.4}
            opacity={f.o}
          />
        );
      })}
      {/* margin editorial + hairline */}
      <line x1={200} y1={96} x2={200} y2={820} stroke={colors.hairline} strokeWidth={2} />
      <line x1={1720} y1={96} x2={1720} y2={820} stroke={colors.hairline} strokeWidth={2} />
      <line x1={90} y1={170} x2={1830} y2={170} stroke={colors.hairline} strokeWidth={2} opacity={0.8} />

      {/* tepi meja: ketebalan fisik */}
      <rect x={90} y={820} width={1740} height={16} fill="#D8CCB2" />
      <rect x={90} y={836} width={1740} height={6} fill="#B7A888" />

      {/* panel kertas terangkat membuka celah mesin */}
      <g transform={`translate(0 ${-lift * 0.32})`}>
        <path
          d={`M90 820 L1830 820 L1830 ${820 - lift} Q960 ${820 - lift - 46} 90 ${820 - lift} Z`}
          fill="url(#desk-panel)"
          opacity={panelOpen}
        />
        <path
          d={`M90 ${820 - lift} Q960 ${820 - lift - 46} 1830 ${820 - lift}`}
          fill="none"
          stroke="#C9B995"
          strokeWidth={3}
          opacity={panelOpen}
        />
        {/* cahaya mesin bocor dari celah */}
        <rect x={90} y={812 - lift} width={1740} height={10} fill="#A9C6B0" opacity={0.55 * panelOpen * glow} />
      </g>

      {/* noda kopi / bekas pakai halus: meja yang dipakai, bukan template */}
      <circle cx={1640} cy={250} r={46} fill="none" stroke="#C4A97E" strokeWidth={7} opacity={0.22} />
      <circle cx={1640} cy={250} r={38} fill="none" stroke="#C4A97E" strokeWidth={3} opacity={0.12} />

      {/* props meja yang dipakai: penggaris kuningan, botol tinta, tumpukan lembar */}
      <g transform="translate(430 772) rotate(-2)">
        <rect x={-260} y={-16} width={520} height={32} rx={3} fill="#C9A35F" />
        <rect x={-260} y={-16} width={520} height={10} fill="#EAD096" />
        {Array.from({length: 21}, (_, i) => (
          <line key={i} x1={-240 + i * 24} y1={-16} x2={-240 + i * 24} y2={i % 5 === 0 ? 6 : -4} stroke="#7A5C30" strokeWidth={2.4} />
        ))}
      </g>
      <g transform="translate(1618 372)">
        <ellipse cx={4} cy={52} rx={52} ry={13} fill="#7A6A4E" opacity={0.3} />
        <path d="M-38 48 L-30 -28 Q0 -44 30 -28 L38 48 Q0 60 -38 48 Z" fill="#23221E" />
        <path d="M-30 -28 Q-34 14 -28 44 L-14 48 Q-20 6 -16 -32 Z" fill="#4B473C" opacity={0.8} />
        <rect x={-20} y={-58} width={40} height={24} rx={5} fill="#8A6A3C" />
        <rect x={-20} y={-58} width={40} height={8} rx={4} fill="#C9A35F" />
        <circle cx={0} cy={12} r={15} fill="#F3ECDB" opacity={0.92} />
        <circle cx={0} cy={12} r={7} fill={colors.sage} />
      </g>
      <g transform="translate(300 668) rotate(3)">
        <rect x={-150} y={-92} width={300} height={196} fill="#E7DEC9" />
        <rect x={-142} y={-100} width={300} height={196} fill="#F6F0E1" stroke="#D8CCB2" strokeWidth={2} />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={-112} y1={-58 + i * 36} x2={86 - i * 30} y2={-58 + i * 36} stroke="#A99B7E" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
        ))}
      </g>
      {/* tumpukan buku arsip + pita sage: meja yang dipakai */}
      <g transform="translate(335 238) rotate(-3)">
        <rect x={-150} y={-26} width={300} height={52} rx={6} fill="#3F5244" />
        <rect x={-150} y={-26} width={300} height={12} fill="#5D7763" />
        <rect x={-138} y={26} width={276} height={44} rx={6} fill="#8A6A3C" />
        <rect x={-138} y={26} width={276} height={10} fill="#C9A35F" />
        <rect x={-126} y={70} width={252} height={40} rx={6} fill="#E7DEC9" stroke="#C9B98F" strokeWidth={2} />
        <path d="M60 -26 Q96 60 74 150" fill="none" stroke="#7C9282" strokeWidth={13} strokeLinecap="round" opacity={0.85} />
      </g>
      <g transform="translate(1560 668) rotate(24)">
        <rect x={-8} y={-120} width={16} height={210} fill={colors.sage} />
        <rect x={-8} y={-120} width={5} height={210} fill="#5D7763" />
        <path d="M-8 90 L0 128 L8 90 Z" fill="#E8D3AC" />
        <path d="M-3 114 L0 128 L3 114 Z" fill={colors.soot} />
      </g>
    </g>
  );
};
