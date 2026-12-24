import React from "react";
import {colors} from "../tokens";

/**
 * BrassGate — gerbang kuningan kecil di mulut panggung: dua tiang,
 * lengkung, jeruji yang berayun membuka, lampu pemeriksaan sage di
 * puncak, dan cahaya frame pertama yang mengalir keluar saat terbuka.
 * open: 0 tertutup, 1 terbuka. lamp: lampu pemeriksaan 0→1.
 * Render sebagai <g> berpusat di dasar gerbang (0,0).
 */
export const BrassGate: React.FC<{open?: number; lamp?: number}> = ({
  open = 0,
  lamp = 0,
}) => {
  const swing = open * 62;
  return (
    <g>
      <defs>
        <linearGradient id="gate-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8A6A3C" />
          <stop offset="0.35" stopColor="#C9A35F" />
          <stop offset="0.62" stopColor="#EAD096" />
          <stop offset="1" stopColor="#93703F" />
        </linearGradient>
        <radialGradient id="gate-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#B9D6BF" stopOpacity={0.85 * lamp} />
          <stop offset="1" stopColor="#B9D6BF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gate-light" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFE9BE" stopOpacity={0.65 * open} />
          <stop offset="1" stopColor="#FFE9BE" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* bayangan + alas batu kertas */}
      <ellipse cx={8} cy={16} rx={190} ry={26} fill="#7A6A4E" opacity={0.3} />
      <rect x={-168} y={-6} width={336} height={22} rx={4} fill="#D8CCB2" />
      <rect x={-168} y={-6} width={336} height={7} rx={3} fill="#EFE6D2" />

      {/* cahaya frame pertama mengalir keluar */}
      <path d="M-40 -300 L420 -210 L420 -30 L-40 -6 Z" fill="url(#gate-light)" />
      <path d="M-20 -250 L360 -190 L360 -70 L-20 -40 Z" fill="url(#gate-light)" opacity={0.7} />

      {/* daun gerbang kiri (berayun membuka ke dalam) */}
      <g transform={`translate(-118 0) scale(${1 - open * 0.9} 1)`}>
        <rect x={0} y={-318} width={118} height={312} fill="#2B2A24" opacity={0.16} />
        {[-96, -64, -32].map((x) => (
          <rect key={x} x={118 + x - 7} y={-306} width={13} height={300} rx={6} fill="url(#gate-brass)" />
        ))}
        <rect x={2} y={-306} width={114} height={16} rx={7} fill="url(#gate-brass)" />
        <rect x={2} y={-168} width={114} height={14} rx={7} fill="url(#gate-brass)" />
        <rect x={2} y={-34} width={114} height={16} rx={7} fill="url(#gate-brass)" />
        <circle cx={104} cy={-160} r={13} fill="none" stroke="#8A6A3C" strokeWidth={7} />
      </g>
      {/* daun gerbang kanan */}
      <g transform={`translate(118 0) scale(${1 - open * 0.9} 1)`}>
        <rect x={-118} y={-318} width={118} height={312} fill="#2B2A24" opacity={0.16} />
        {[32, 64, 96].map((x) => (
          <rect key={x} x={-118 + x - 7} y={-306} width={13} height={300} rx={6} fill="url(#gate-brass)" />
        ))}
        <rect x={-116} y={-306} width={114} height={16} rx={7} fill="url(#gate-brass)" />
        <rect x={-116} y={-168} width={114} height={14} rx={7} fill="url(#gate-brass)" />
        <rect x={-116} y={-34} width={114} height={16} rx={7} fill="url(#gate-brass)" />
        <circle cx={-104} cy={-160} r={13} fill="none" stroke="#8A6A3C" strokeWidth={7} />
      </g>

      {/* tiang kuningan + bola puncak */}
      {[-132, 132].map((x) => (
        <g key={x}>
          <rect x={x - 17} y={-352} width={34} height={352} rx={10} fill="url(#gate-brass)" />
          <rect x={x - 17} y={-352} width={10} height={352} rx={5} fill="#F4E3B2" opacity={0.65} />
          <rect x={x - 26} y={-66} width={52} height={20} rx={6} fill="#8A6A3C" />
          <circle cx={x} cy={-376} r={24} fill="url(#gate-brass)" />
          <circle cx={x - 7} cy={-384} r={7} fill="#FFF3D0" opacity={0.9} />
        </g>
      ))}

      {/* lengkung atas + kunci tengah */}
      <path d="M-132 -352 Q0 -448 132 -352" fill="none" stroke="url(#gate-brass)" strokeWidth={26} strokeLinecap="round" />
      <path d="M-132 -360 Q0 -456 132 -360" fill="none" stroke="#F4E3B2" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
      <g transform={`translate(0 -398) rotate(${swing * 0.4})`}>
        <rect x={-26} y={-30} width={52} height={62} rx={10} fill="url(#gate-brass)" stroke="#7A5C30" strokeWidth={3} />
        <circle cx={0} cy={-4} r={10} fill="#4A3A1E" />
        <rect x={-4} y={-4} width={8} height={22} rx={4} fill="#4A3A1E" />
      </g>

      {/* lampu pemeriksaan sage di puncak */}
      <circle cx={0} cy={-478} r={86} fill="url(#gate-lamp)" />
      <path d="M0 -428 L0 -452" stroke="#8A6A3C" strokeWidth={10} strokeLinecap="round" />
      <circle cx={0} cy={-478} r={27} fill={lamp > 0.35 ? "#A9C6B0" : "#46544A"} stroke="url(#gate-brass)" strokeWidth={8} />
      <circle cx={-8} cy={-487} r={8} fill="#EFF7F0" opacity={0.35 + lamp * 0.65} />
      <circle cx={0} cy={-478} r={27} fill="none" stroke={colors.sage} strokeWidth={2} opacity={0.6} />
    </g>
  );
};

/**
 * GateNotch — takik gerbang kecil di sepanjang garis arah: tiang
 * kuningan, lampu pemeriksaan sage, dan blok kertas yang dibangun
 * mesin setelah lampu menyala. lit: lampu 0→1, built: blok tumbuh 0→1.
 * Render sebagai <g> berpusat di titik garis (0,0).
 */
export const GateNotch: React.FC<{lit?: number; built?: number}> = ({
  lit = 0,
  built = 0,
}) => (
  <g>
    <defs>
      <linearGradient id="notch-brass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8A6A3C" />
        <stop offset="0.5" stopColor="#EAD096" />
        <stop offset="1" stopColor="#93703F" />
      </linearGradient>
    </defs>
    <ellipse cx={4} cy={8} rx={52} ry={10} fill="#7A6A4E" opacity={0.3} />
    <rect x={-8} y={-66} width={16} height={70} rx={6} fill="url(#notch-brass)" />
    <rect x={-8} y={-66} width={6} height={70} rx={3} fill="#F4E3B2" opacity={0.65} />
    <circle cx={0} cy={-84} r={30} fill="#A9C6B0" opacity={0.4 * lit} />
    <circle cx={0} cy={-84} r={14} fill={lit > 0.4 ? "#A9C6B0" : "#46544A"}
      stroke="#8A6A3C" strokeWidth={5} />
    <circle cx={-4} cy={-89} r={4} fill="#EFF7F0" opacity={0.35 + lit * 0.65} />
    {/* blok kertas yang dibangun mesin di samping takik */}
    <g transform={`translate(46 -2) scale(${built})`}>
      <rect x={-36} y={-58} width={72} height={58} fill="#F6F0E1" stroke="#C9B98F" strokeWidth={3} />
      <rect x={-36} y={-58} width={72} height={16} fill={colors.sage} opacity={0.9} />
      {[0, 1].map((i) => (
        <line key={i} x1={-24} y1={-28 + i * 16} x2={20 - i * 10} y2={-28 + i * 16}
          stroke="#A99B7E" strokeWidth={4} strokeLinecap="round" opacity={0.65} />
      ))}
      <path d="M36 -58 L48 -46 L48 12 L36 0 Z" fill="#E3D7BC" />
    </g>
  </g>
);
