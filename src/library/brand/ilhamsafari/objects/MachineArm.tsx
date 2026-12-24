import React from "react";
import {colors} from "../tokens";

/**
 * MachineArm — lengan mesin kuningan/soot di bawah meja yang bangun dan
 * membangun mengikuti garis sage, tidak pernah mendahuluinya.
 * Pangkal di (0,0), lengan terangkat ke atas-kiri saat reach 0→1,
 * gripper membuka/menutup (grip), lampu sage di siku (lamp).
 * Render sebagai <g>.
 */
export const MachineArm: React.FC<{
  reach?: number;
  grip?: number;
  lamp?: number;
}> = ({reach = 1, grip = 0, lamp = 1}) => {
  const a1 = -6 - reach * 22; // bahu
  const a2 = 38 - reach * 62; // siku relatif
  const l1 = 300;
  const l2 = 270;
  const ex = Math.sin((a1 * Math.PI) / 180) * l1;
  const ey = -Math.cos((a1 * Math.PI) / 180) * l1;
  const open = 36 - grip * 29; // grip = gaya menutup: 0 terbuka lebar, 1 menjepit takik
  return (
    <g>
      <defs>
        <linearGradient id="arm-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8A6A3C" />
          <stop offset="0.35" stopColor="#C9A35F" />
          <stop offset="0.62" stopColor="#E3C98C" />
          <stop offset="1" stopColor="#93703F" />
        </linearGradient>
        <linearGradient id="arm-dark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#35322B" />
          <stop offset="0.5" stopColor="#4B473C" />
          <stop offset="1" stopColor="#2A2822" />
        </linearGradient>
        <radialGradient id="arm-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#B9D6BF" stopOpacity={0.8 * lamp} />
          <stop offset="1" stopColor="#B9D6BF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* rel pangkal + roda */}
      <rect x={-120} y={-16} width={240} height={18} rx={8} fill="#2E2C26" />
      <rect x={-120} y={-16} width={240} height={6} rx={3} fill="#4B473C" />
      {[-78, 0, 78].map((x) => (
        <g key={x}>
          <circle cx={x} cy={16} r={21} fill="#23221E" stroke="#4B473C" strokeWidth={5} />
          <circle cx={x} cy={16} r={6} fill="#8A6A3C" />
        </g>
      ))}
      {/* menara pangkal */}
      <path d="M-64 -14 L-40 -128 Q0 -146 40 -128 L64 -14 Z" fill="url(#arm-dark)" />
      <path d="M-64 -14 L-40 -128 L-18 -134 L-34 -14 Z" fill="#5A5546" opacity={0.7} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={-34 + i * 34} cy={-44} r={5} fill="#C9A35F" opacity={0.9} />
      ))}

      {/* segmen bahu */}
      <g transform={`translate(0 -128) rotate(${a1})`}>
        <rect x={-36} y={-l1} width={72} height={l1} rx={30} fill="url(#arm-brass)" />
        <rect x={-36} y={-l1} width={20} height={l1} rx={9} fill="#F0DCA6" opacity={0.55} />
        {/* piston */}
        <rect x={34} y={-l1 + 40} width={13} height={l1 - 90} rx={6} fill="#6E6A5E" />
        <rect x={37} y={-l1 + 40} width={4} height={l1 - 90} fill="#CFC9B8" />
        {/* kabel */}
        <path d={`M-34 -20 Q-58 ${-l1 / 2} -34 ${-l1 + 26}`} fill="none" stroke="#1E1D1A" strokeWidth={9} strokeLinecap="round" />
        <circle cx={0} cy={0} r={40} fill="url(#arm-dark)" stroke="#8A6A3C" strokeWidth={6} />
        <circle cx={0} cy={0} r={14} fill="#C9A35F" />
      </g>

      {/* segmen siku + gripper */}
      <g transform={`translate(${ex} ${-128 + ey}) rotate(${a1 + a2})`}>
        <rect x={-29} y={-l2} width={58} height={l2} rx={25} fill="url(#arm-brass)" />
        <rect x={-29} y={-l2} width={16} height={l2} rx={7} fill="#F0DCA6" opacity={0.55} />
        <path d={`M28 -16 Q48 ${-l2 / 2} 26 ${-l2 + 30}`} fill="none" stroke="#1E1D1A" strokeWidth={8} strokeLinecap="round" />
        <circle cx={0} cy={0} r={34} fill="url(#arm-dark)" stroke="#8A6A3C" strokeWidth={6} />
        <circle cx={0} cy={0} r={12} fill="#C9A35F" />
        {/* lampu pemeriksaan sage di siku */}
        <circle cx={0} cy={0} r={66} fill="url(#arm-lamp)" />
        <circle cx={0} cy={-46} r={10} fill={lamp > 0.4 ? "#A9C6B0" : "#3E4A40"} stroke="#8A6A3C" strokeWidth={4} />
        {/* pergelangan + gripper dua jari kuningan */}
        <g transform={`translate(0 ${-l2})`}>
          <circle cx={0} cy={0} r={26} fill="url(#arm-dark)" stroke="#8A6A3C" strokeWidth={5} />
          {/* blok takik kertas yang dijepit gripper saat grip menutup */}
          <g opacity={grip} transform={`translate(0 ${-64 - grip * 8})`}>
            <rect x={-30} y={-42} width={60} height={84} fill="#F6F0E1" stroke="#C9B98F" strokeWidth={4} />
            <rect x={-30} y={-42} width={60} height={20} fill={colors.sage} />
            <line x1={-18} y1={2} x2={18} y2={2} stroke="#A99B7E" strokeWidth={5} strokeLinecap="round" />
            <line x1={-18} y1={20} x2={8} y2={20} stroke="#A99B7E" strokeWidth={5} strokeLinecap="round" />
            <circle cx={0} cy={-58} r={13} fill="#A9C6B0" stroke="#8A6A3C" strokeWidth={5} />
          </g>
          <g transform={`rotate(${-open})`}>
            <path d="M-12 0 Q-52 -62 -40 -138 Q-20 -146 -10 -128 Q-18 -64 8 -10 Z" fill="url(#arm-brass)" stroke="#7A5C30" strokeWidth={3} />
          </g>
          <g transform={`rotate(${open})`}>
            <path d="M12 0 Q52 -62 40 -138 Q20 -146 10 -128 Q18 -64 -8 -10 Z" fill="url(#arm-brass)" stroke="#7A5C30" strokeWidth={3} />
          </g>
          <circle cx={0} cy={-30} r={7} fill={colors.sage} opacity={0.9} />
        </g>
      </g>
    </g>
  );
};
