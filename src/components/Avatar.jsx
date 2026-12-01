export default function Avatar({ p }) {
  const a = p.s[1], b = p.s[2], hc = p.h[1], hb = p.h[2], ec = p.e[1], body = "M20 220Q22 158 70 150L130 150Q178 158 180 220Z";
  return (
    <svg viewBox="0 0 200 220" role="img" aria-label={`Avatar: cabelo ${p.h[0]}, olhos ${p.e[0]}, pele ${p.s[0]}`}>
      <defs>
        <radialGradient id="sk" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient>
        <clipPath id="bc"><path d={body} /></clipPath>
      </defs>
      <circle cx="47" cy="90" r="12" fill="url(#sk)" /><circle cx="153" cy="90" r="12" fill="url(#sk)" />
      <circle cx="47" cy="90" r="5" fill={b} /><circle cx="153" cy="90" r="5" fill={b} />
      <rect x="84" y="126" width="32" height="34" fill={b} /><path d={body} fill="#33b5ea" />
      <g clipPath="url(#bc)"><rect x="0" y="192" width="200" height="30" fill="#ff3fa4" /></g>
      <path d="M68 150Q100 178 132 150L124 138Q100 158 76 138Z" fill="#ff3fa4" />
      <path d="M91 160L89 202M109 160L111 198" stroke="#2a2a34" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="100" cy="84" rx="52" ry="58" fill="url(#sk)" />
      <path d="M49 80Q38 16 100 16Q162 16 151 80Q146 50 128 44Q100 56 72 44Q54 50 49 80Z" fill={hc} />
      <path d="M72 28Q100 20 128 28" stroke="#fff" opacity=".2" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="64" y="58" width="26" height="8" rx="4" fill={hb} transform="rotate(-8 77 62)" />
      <rect x="110" y="58" width="26" height="8" rx="4" fill={hb} transform="rotate(8 123 62)" />
      {[78, 122].map((x) => (
        <g key={x}><ellipse cx={x} cy="84" rx="9" ry="10" fill="#fff" /><circle cx={x} cy="85" r="6.5" fill={ec} /><circle cx={x} cy="85" r="3.2" fill="#15151a" /><circle cx={x + 2} cy="82" r="1.8" fill="#fff" /></g>
      ))}
      <ellipse cx="100" cy="101" rx="9" ry="6" fill={b} />
      <path d="M84 118Q100 128 116 118" stroke="#6b2f22" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
