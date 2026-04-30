// Lord Ganesha SVG — white/cream with dark maroon outlines, matching traditional art style
export default function GaneshaLogo({ size = 40 }: { size?: number; id?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 240"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* === HALO === */}
      <circle cx="100" cy="90" r="65" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.6" />

      {/* === CROWN === */}
      <polygon points="100,8 88,28 76,22 84,38 116,38 124,22 112,28" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="1.5" />
      <polygon points="100,8 94,20 106,20" fill="#C9A84C" stroke="#7B1C2E" strokeWidth="1" />
      <rect x="82" y="34" width="36" height="8" rx="3" fill="#C9A84C" stroke="#7B1C2E" strokeWidth="1" />
      <circle cx="100" cy="10" r="3" fill="#E8751A" />
      <circle cx="88" cy="24" r="2" fill="#E8751A" />
      <circle cx="112" cy="24" r="2" fill="#E8751A" />
      <circle cx="84" cy="34" r="2" fill="#F0D080" />
      <circle cx="116" cy="34" r="2" fill="#F0D080" />
      <circle cx="100" cy="34" r="2.5" fill="#F0D080" />

      {/* === LEFT EAR === */}
      <ellipse cx="56" cy="82" rx="18" ry="22" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" />
      <ellipse cx="56" cy="82" rx="10" ry="14" fill="#F0D8B0" stroke="#7B1C2E" strokeWidth="1" />

      {/* === RIGHT EAR === */}
      <ellipse cx="144" cy="82" rx="18" ry="22" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" />
      <ellipse cx="144" cy="82" rx="10" ry="14" fill="#F0D8B0" stroke="#7B1C2E" strokeWidth="1" />

      {/* === HEAD === */}
      <ellipse cx="100" cy="82" rx="36" ry="40" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2.5" />

      {/* === EYES (serene, closed) === */}
      <path d="M83 76 Q88 71 93 76" stroke="#7B1C2E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M107 76 Q112 71 117 76" stroke="#7B1C2E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="88" cy="76" r="1.5" fill="#7B1C2E" />
      <circle cx="112" cy="76" r="1.5" fill="#7B1C2E" />

      {/* === TILAK === */}
      <path d="M97 65 Q100 59 103 65" stroke="#E8751A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="100" cy="68" r="2.5" fill="#E8751A" />

      {/* === TRUNK (curling left) === */}
      <path d="M93 100 Q80 114 76 128 Q72 142 80 148 Q88 154 94 146 Q98 138 90 134"
        fill="none" stroke="#7B1C2E" strokeWidth="8" strokeLinecap="round" />
      <path d="M93 100 Q80 114 76 128 Q72 142 80 148 Q88 154 94 146 Q98 138 90 134"
        fill="none" stroke="#F5E6C8" strokeWidth="5" strokeLinecap="round" />

      {/* === TUSK === */}
      <path d="M110 94 Q126 82 130 66" stroke="#FFFDE7" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M110 94 Q126 82 130 66" stroke="#7B1C2E" strokeWidth="1" strokeLinecap="round" fill="none" />

      {/* === NECK ORNAMENT === */}
      <path d="M78 112 Q100 120 122 112" stroke="#C9A84C" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="100" cy="116" r="4" fill="#C9A84C" stroke="#7B1C2E" strokeWidth="1" />
      <circle cx="86" cy="114" r="2.5" fill="#E8751A" />
      <circle cx="114" cy="114" r="2.5" fill="#E8751A" />

      {/* === BODY === */}
      <ellipse cx="100" cy="170" rx="40" ry="38" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2.5" />

      {/* === BELLY JEWEL === */}
      <circle cx="100" cy="164" r="8" fill="#C9A84C" stroke="#7B1C2E" strokeWidth="1.5" />
      <circle cx="100" cy="164" r="4" fill="#F0D080" />

      {/* === WAIST BAND === */}
      <path d="M62 180 Q100 190 138 180" stroke="#C9A84C" strokeWidth="3.5" fill="none" />
      <path d="M64 185 Q100 194 136 185" stroke="#E8751A" strokeWidth="1.5" fill="none" opacity="0.7" />

      {/* === LEFT ARM === */}
      <ellipse cx="66" cy="148" rx="13" ry="9" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" transform="rotate(-35 66 148)" />
      <ellipse cx="54" cy="166" rx="11" ry="8" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" transform="rotate(-15 54 166)" />
      {/* Modak */}
      <circle cx="50" cy="178" r="10" fill="#E8751A" stroke="#7B1C2E" strokeWidth="1.5" />
      <circle cx="50" cy="178" r="5" fill="#F0A050" />

      {/* === RIGHT ARM === */}
      <ellipse cx="134" cy="148" rx="13" ry="9" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" transform="rotate(35 134 148)" />
      <ellipse cx="148" cy="164" rx="11" ry="8" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" transform="rotate(15 148 164)" />
      {/* Blessing hand */}
      <ellipse cx="152" cy="176" rx="9" ry="11" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" />
      <path d="M147 168 Q145 160 147 154" stroke="#7B1C2E" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M152 167 Q151 159 153 153" stroke="#7B1C2E" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M157 168 Q157 160 158 154" stroke="#7B1C2E" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Bangles */}
      <path d="M60 158 Q66 154 72 158" stroke="#C9A84C" strokeWidth="2.5" fill="none" />
      <path d="M128 158 Q134 154 140 158" stroke="#C9A84C" strokeWidth="2.5" fill="none" />

      {/* === CROSSED LEGS === */}
      <ellipse cx="74" cy="202" rx="24" ry="14" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" transform="rotate(-8 74 202)" />
      <ellipse cx="126" cy="202" rx="24" ry="14" fill="#F5E6C8" stroke="#7B1C2E" strokeWidth="2" transform="rotate(8 126 202)" />
      <ellipse cx="60" cy="210" rx="13" ry="7" fill="#F0D8B0" stroke="#7B1C2E" strokeWidth="1.5" />
      <ellipse cx="140" cy="210" rx="13" ry="7" fill="#F0D8B0" stroke="#7B1C2E" strokeWidth="1.5" />

      {/* === LOTUS BASE === */}
      <path d="M100 218 Q84 206 70 216 Q84 228 100 230 Q116 228 130 216 Q116 206 100 218Z" fill="#C9A84C" stroke="#7B1C2E" strokeWidth="1.5" opacity="0.9" />
      <path d="M100 224 Q68 214 50 226 Q68 238 100 240 Q132 238 150 226 Q132 214 100 224Z" fill="#C9A84C" stroke="#7B1C2E" strokeWidth="1" opacity="0.7" />
      <path d="M66 218 Q50 210 44 222 Q52 230 68 226Z" fill="#C9A84C" stroke="#7B1C2E" strokeWidth="1" opacity="0.8" />
      <path d="M134 218 Q150 210 156 222 Q148 230 132 226Z" fill="#C9A84C" stroke="#7B1C2E" strokeWidth="1" opacity="0.8" />
    </svg>
  );
}
