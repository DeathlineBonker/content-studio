import React from "react";
import {colors} from "../tokens";

/**
 * DeskBooks — tumpukan buku editorial di meja kertas: sampul kain,
 * punggung berjahit, halaman berlapis, bayangan kontak.
 * open: 0 buku atas tertutup, 1 buku atas membuka (halaman menyebar).
 * Render sebagai <g>, titik asal di tengah dasar tumpukan.
 */
const Book: React.FC<{
  y: number; w: number; h: number; rot: number;
  cover: string; coverDark: string; band: string;
}> = ({y, w, h, rot, cover, coverDark, band}) => (
  <g transform={`translate(0 ${y}) rotate(${rot})`}>
    <ellipse cx={8} cy={h / 2 + 8} rx={w * 0.52} ry={16} fill="#7A6A4E" opacity={0.3} />
    {/* blok halaman */}
    <rect x={-w / 2 + 14} y={-h / 2 + 7} width={w - 20} height={h - 10} fill="#F6F0E1" />
    {Array.from({length: 7}, (_, i) => (
      <line key={i} x1={-w / 2 + 22} y1={-h / 2 + 13 + i * ((h - 22) / 6)}
        x2={w / 2 - 16} y2={-h / 2 + 13 + i * ((h - 22) / 6)}
        stroke="#D8CCB2" strokeWidth={2} opacity={0.8} />
    ))}
    {/* sampul atas + punggung */}
    <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2 - 8} ${-h / 2 + 14} L${-w / 2 + 14} ${-h / 2 + 14} Z`} fill={cover} />
    <rect x={-w / 2} y={-h / 2} width={26} height={h} fill={coverDark} />
    <rect x={-w / 2 + 26} y={-h / 2} width={4} height={h} fill="#00000022" />
    {[0.22, 0.5, 0.78].map((f) => (
      <rect key={f} x={-w / 2 + 3} y={-h / 2 + h * f - 3} width={20} height={6} fill={band} opacity={0.85} />
    ))}
    {/* tepi bawah sampul */}
    <path d={`M${-w / 2} ${h / 2} L${w / 2 - 6} ${h / 2} L${w / 2 - 14} ${h / 2 - 9} L${-w / 2 + 14} ${h / 2 - 9} Z`} fill={coverDark} opacity={0.9} />
  </g>
);

export const DeskBooks: React.FC<{open?: number}> = ({open = 0}) => {
  const spread = open * 270;
  const lift = open * 62;
  return (
    <g>
      <defs>
        <linearGradient id="books-page" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#EFE6D2" />
          <stop offset="0.5" stopColor="#FDFAF1" />
          <stop offset="1" stopColor="#EAE0C9" />
        </linearGradient>
      </defs>
      <Book y={-34} w={400} h={68} rot={-2.2} cover="#3F5244" coverDark="#2E3E33" band="#C9A35F" />
      <Book y={-96} w={366} h={60} rot={1.6} cover="#6E4A35" coverDark="#54382A" band="#E3C98C" />
      {/* buku atas membuka: dua halaman menyebar dari punggung tengah */}
      <g transform={`translate(0 ${-128 - lift})`}>
        <ellipse cx={6} cy={44} rx={210} ry={15} fill="#7A6A4E" opacity={0.28} />
        <g transform={`rotate(${-open * 15})`}>
          <path d={`M0 26 L${-168 - spread * 0.4} ${6 - open * 30} L${-168 - spread * 0.4} ${-44 - open * 18} L0 ${-26} Z`}
            fill="url(#books-page)" stroke="#D8CCB2" strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={-150 - spread * 0.36} y1={-26 - open * 16 + i * 15}
              x2={-34} y2={-14 + i * 11} stroke="#A99B7E" strokeWidth={3.4}
              strokeLinecap="round" opacity={0.55 * open + 0.12} />
          ))}
        </g>
        <g transform={`rotate(${open * 15})`}>
          <path d={`M0 26 L${168 + spread * 0.4} ${6 - open * 30} L${168 + spread * 0.4} ${-44 - open * 18} L0 ${-26} Z`}
            fill="url(#books-page)" stroke="#D8CCB2" strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={34} y1={-14 + i * 11}
              x2={150 + spread * 0.36} y2={-26 - open * 16 + i * 15}
              stroke="#A99B7E" strokeWidth={3.4} strokeLinecap="round"
              opacity={0.55 * open + 0.12} />
          ))}
          {/* sketsa plat kecil di halaman kanan */}
          <rect x={72} y={-34 - open * 12} width={52} height={52} fill="none"
            stroke={colors.sage} strokeWidth={3} opacity={0.25 + open * 0.6}
            transform={`rotate(${-open * 15} 98 -8)`} />
        </g>
        {/* punggung tengah + sampul bawah */}
        <path d={`M${-176 - spread * 0.4} ${34 - open * 24} L0 46 L${176 + spread * 0.4} ${34 - open * 24} L${168 + spread * 0.4} ${14 - open * 28} L0 26 L${-168 - spread * 0.4} ${14 - open * 28} Z`}
          fill="#54382A" />
        <rect x={-7} y={-30} width={14} height={62} rx={6} fill="#6E4A35" />
        {/* pita pembatas sage menjuntai */}
        <path d={`M14 30 Q${30 + open * 22} ${66 + open * 10} ${18 + open * 34} ${96 + open * 14}`}
          fill="none" stroke={colors.sage} strokeWidth={9} strokeLinecap="round" opacity={0.9} />
      </g>
    </g>
  );
};
