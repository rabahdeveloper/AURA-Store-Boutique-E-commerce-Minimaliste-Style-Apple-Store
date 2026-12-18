import { FINISHES } from "./data";

export function ProductSVG({
  type,
  finishId = "titanium",
  className = "w-full h-full",
}) {
  const f = FINISHES[finishId] || FINISHES.titanium;
  const stroke =
    finishId === "silver" || finishId === "sand"
      ? "#A1A1A6"
      : "rgba(255,255,255,0.12)";

  const svgClass = `${className} drop-shadow-[0_20px_30px_rgba(0,0,0,0.08)] transition-transform duration-500`;

  switch (type) {
    case "headphones":
      return (
        <svg viewBox="0 0 240 240" className={svgClass} fill="none">
          <path
            d="M52 128 C52 52, 188 52, 188 128"
            stroke={f.hex}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M62 122 C62 62, 178 62, 178 122"
            stroke={f.light}
            strokeWidth="4"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
          <rect x="46" y="114" width="12" height="36" rx="6" fill={f.light} />
          <rect x="182" y="114" width="12" height="36" rx="6" fill={f.light} />
          <rect
            x="30"
            y="128"
            width="44"
            height="72"
            rx="22"
            fill={f.hex}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect x="64" y="136" width="14" height="56" rx="7" fill={f.shade} />
          <rect
            x="166"
            y="128"
            width="44"
            height="72"
            rx="22"
            fill={f.hex}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect x="162" y="136" width="14" height="56" rx="7" fill={f.shade} />
          <ellipse
            cx="46"
            cy="154"
            rx="5"
            ry="16"
            fill={f.light}
            fillOpacity="0.35"
          />
          <ellipse
            cx="194"
            cy="154"
            rx="5"
            ry="16"
            fill={f.light}
            fillOpacity="0.35"
          />
        </svg>
      );

    case "earbuds":
      return (
        <svg viewBox="0 0 240 240" className={svgClass} fill="none">
          <rect
            x="52"
            y="110"
            width="136"
            height="92"
            rx="34"
            fill={f.hex}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <line
            x1="54"
            y1="142"
            x2="186"
            y2="142"
            stroke={f.shade}
            strokeWidth="2"
          />
          <circle cx="120" cy="164" r="3" fill="#34C759" />
          <rect
            x="82"
            y="54"
            width="22"
            height="58"
            rx="11"
            fill={f.light}
            stroke={stroke}
            strokeWidth="1"
          />
          <circle cx="88" cy="68" r="14" fill={f.hex} />
          <rect
            x="136"
            y="54"
            width="22"
            height="58"
            rx="11"
            fill={f.light}
            stroke={stroke}
            strokeWidth="1"
          />
          <circle cx="152" cy="68" r="14" fill={f.hex} />
        </svg>
      );

    case "keyboard":
      return (
        <svg viewBox="0 0 240 240" className={svgClass} fill="none">
          <rect
            x="18"
            y="82"
            width="204"
            height="78"
            rx="12"
            fill={f.hex}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <g fill={f.light} fillOpacity="0.88">
            <rect x="28" y="94" width="16" height="12" rx="3" />
            <rect x="48" y="94" width="16" height="12" rx="3" />
            <rect x="68" y="94" width="16" height="12" rx="3" />
            <rect x="88" y="94" width="16" height="12" rx="3" />
            <rect x="108" y="94" width="16" height="12" rx="3" />
            <rect x="128" y="94" width="16" height="12" rx="3" />
            <rect x="148" y="94" width="16" height="12" rx="3" />
            <rect x="168" y="94" width="16" height="12" rx="3" />
            <rect x="188" y="94" width="24" height="12" rx="3" />
            <rect x="28" y="112" width="24" height="12" rx="3" />
            <rect x="56" y="112" width="16" height="12" rx="3" />
            <rect x="76" y="112" width="16" height="12" rx="3" />
            <rect x="96" y="112" width="16" height="12" rx="3" />
            <rect x="116" y="112" width="16" height="12" rx="3" />
            <rect x="136" y="112" width="16" height="12" rx="3" />
            <rect x="156" y="112" width="16" height="12" rx="3" />
            <rect x="176" y="112" width="36" height="12" rx="3" />
            <rect x="28" y="130" width="20" height="12" rx="3" />
            <rect x="52" y="130" width="20" height="12" rx="3" />
            <rect x="76" y="130" width="84" height="12" rx="3" />
            <rect x="164" y="130" width="22" height="12" rx="3" />
            <rect x="190" y="130" width="22" height="12" rx="3" />
          </g>
        </svg>
      );

    case "speaker":
      return (
        <svg viewBox="0 0 240 240" className={svgClass} fill="none">
          <circle
            cx="120"
            cy="126"
            r="76"
            fill={f.hex}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <ellipse cx="120" cy="58" rx="46" ry="12" fill={f.light} />
          <circle cx="120" cy="58" r="7" fill="#0071E3" fillOpacity="0.7" />
          <circle
            cx="120"
            cy="126"
            r="56"
            stroke={f.shade}
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <circle
            cx="120"
            cy="126"
            r="38"
            stroke={f.shade}
            strokeWidth="1"
            strokeDasharray="2 5"
          />
        </svg>
      );

    case "dock":
      return (
        <svg viewBox="0 0 240 240" className={svgClass} fill="none">
          <ellipse
            cx="120"
            cy="176"
            rx="76"
            ry="20"
            fill={f.hex}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect x="112" y="88" width="16" height="88" rx="6" fill={f.light} />
          <circle
            cx="120"
            cy="84"
            r="34"
            fill={f.hex}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <circle
            cx="120"
            cy="84"
            r="20"
            stroke={f.light}
            strokeWidth="2"
            strokeOpacity="0.6"
          />
        </svg>
      );

    case "stand":
    default:
      return (
        <svg viewBox="0 0 240 240" className={svgClass} fill="none">
          <rect
            x="64"
            y="176"
            width="112"
            height="16"
            rx="8"
            fill={f.hex}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect x="114" y="64" width="12" height="114" rx="4" fill={f.light} />
          <path
            d="M88 64 C88 48, 152 48, 152 64"
            stroke={f.shade}
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
