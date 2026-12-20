import type { ProjectVisualVariant } from "@/types";

export function ProjectArtwork({
  variant,
  isLight,
}: {
  variant: ProjectVisualVariant;
  isLight: boolean;
}) {
  const strokePrimary = isLight ? "rgba(39,34,30,0.22)" : "rgba(255,241,230,0.22)";
  const strokeAccent = "#CB997E";
  const strokeSage = "#A5A58D";

  switch (variant) {
    case "pdfkit":
      return (
        <svg className="project-art__svg" viewBox="0 0 640 420" fill="none" aria-hidden="true">
          {/* Layered PDF document sheets representing merge, split, compress & sign */}
          <rect x="116" y="72" width="190" height="252" stroke={strokeSage} strokeWidth="1" />
          <rect x="180" y="92" width="190" height="252" stroke={strokePrimary} strokeWidth="1.2" />
          <rect x="244" y="64" width="212" height="278" stroke={strokeAccent} strokeWidth="1.5" />
          {/* Folded page corner */}
          <path d="M412 64V108H456" stroke={strokeAccent} strokeWidth="1.2" />
          {/* Editorial page content bars */}
          <rect x="276" y="106" width="104" height="6" fill={strokeAccent} opacity="0.85" />
          <rect x="276" y="128" width="144" height="3" fill={strokePrimary} />
          <rect x="276" y="142" width="132" height="3" fill={strokePrimary} />
          <rect x="276" y="156" width="110" height="3" fill={strokePrimary} />
          {/* Compression arrows */}
          <path d="M490 156L524 190L490 224" stroke={strokeSage} strokeWidth="1.2" />
          <path d="M518 156L552 190L518 224" stroke={strokeAccent} strokeWidth="1.2" />
          {/* Signature wave */}
          <path
            d="M278 278C296 254 306 296 324 270C340 246 352 292 372 268C384 254 398 274 416 266"
            stroke={strokeAccent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line x1="276" y1="296" x2="420" y2="296" stroke={strokePrimary} strokeWidth="1" />
        </svg>
      );

    case "research":
      return (
        <svg className="project-art__svg" viewBox="0 0 640 400" fill="none" aria-hidden="true">
          <rect x="72" y="64" width="136" height="176" stroke={strokePrimary} strokeWidth="1" />
          <rect x="92" y="92" width="96" height="6" fill={strokePrimary} />
          <rect x="92" y="110" width="76" height="4" fill={strokePrimary} />
          <rect x="92" y="124" width="88" height="4" fill={strokePrimary} />
          <rect x="92" y="138" width="60" height="4" fill={strokePrimary} />
          <rect x="252" y="102" width="136" height="176" stroke={strokeAccent} strokeWidth="1.2" />
          <rect x="272" y="130" width="96" height="6" fill={strokeAccent} opacity="0.75" />
          <rect x="272" y="148" width="82" height="4" fill={strokePrimary} />
          <rect x="272" y="162" width="72" height="4" fill={strokePrimary} />
          <rect x="432" y="76" width="136" height="176" stroke={strokeSage} strokeWidth="1" />
          <path d="M208 152H252M388 190H432" stroke={strokeAccent} strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="320" cy="316" r="24" stroke={strokeAccent} strokeWidth="1.2" />
          <circle cx="320" cy="316" r="4" fill={strokeAccent} />
          <path d="M140 240L300 304M320 278V292M500 252L340 304" stroke={strokePrimary} strokeWidth="1" />
        </svg>
      );

    case "translation":
      return (
        <svg className="project-art__svg" viewBox="0 0 640 400" fill="none" aria-hidden="true">
          <path d="M40 200C120 120 200 280 280 200C360 120 440 280 520 200C560 160 590 180 610 195" stroke={strokeSage} strokeWidth="1.5" />
          <path d="M40 220C140 155 210 265 320 200C430 135 500 245 600 180" stroke={strokeAccent} strokeWidth="1.2" opacity="0.88" />
          <path d="M40 180C150 245 230 135 320 200C410 265 490 155 600 220" stroke={strokePrimary} strokeWidth="1" />
          <circle cx="170" cy="200" r="56" stroke={strokePrimary} strokeWidth="1" />
          <circle cx="470" cy="200" r="56" stroke={strokePrimary} strokeWidth="1" />
          <line x1="226" y1="200" x2="414" y2="200" stroke={strokeAccent} strokeWidth="1" strokeDasharray="3 5" />
        </svg>
      );

    case "security":
      return (
        <svg className="project-art__svg" viewBox="0 0 640 400" fill="none" aria-hidden="true">
          <circle cx="320" cy="200" r="145" stroke={strokePrimary} strokeWidth="1" />
          <circle cx="320" cy="200" r="108" stroke={strokeAccent} strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="320" cy="200" r="72" stroke={strokePrimary} strokeWidth="1.2" />
          <path d="M320 136L372 158V204C372 238 349 262 320 274C291 262 268 238 268 204V158L320 136Z" stroke={strokeAccent} strokeWidth="1.5" />
          <circle cx="320" cy="198" r="10" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="320" y1="208" x2="320" y2="230" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="80" y1="200" x2="175" y2="200" stroke={strokeSage} strokeWidth="1" />
          <line x1="465" y1="200" x2="560" y2="200" stroke={strokeSage} strokeWidth="1" />
        </svg>
      );

    case "network":
      return (
        <svg className="project-art__svg" viewBox="0 0 640 400" fill="none" aria-hidden="true">
          <line x1="150" y1="120" x2="320" y2="170" stroke={strokePrimary} strokeWidth="1" />
          <line x1="320" y1="170" x2="490" y2="120" stroke={strokePrimary} strokeWidth="1" />
          <line x1="320" y1="170" x2="210" y2="290" stroke={strokeAccent} strokeWidth="1.2" />
          <line x1="320" y1="170" x2="440" y2="280" stroke={strokePrimary} strokeWidth="1" />
          <line x1="150" y1="120" x2="210" y2="290" stroke={strokeSage} strokeWidth="1" strokeDasharray="4 4" />
          <line x1="490" y1="120" x2="440" y2="280" stroke={strokeSage} strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="320" cy="170" r="28" stroke={strokeAccent} strokeWidth="1.5" fill="none" />
          <circle cx="320" cy="170" r="6" fill={strokeAccent} />
          <circle cx="150" cy="120" r="16" stroke={strokePrimary} strokeWidth="1.2" />
          <circle cx="490" cy="120" r="16" stroke={strokePrimary} strokeWidth="1.2" />
          <circle cx="210" cy="290" r="18" stroke={strokeSage} strokeWidth="1.2" />
          <circle cx="440" cy="280" r="14" stroke={strokePrimary} strokeWidth="1.2" />
        </svg>
      );

    case "chatbot":
      return (
        <svg className="project-art__svg" viewBox="0 0 640 400" fill="none" aria-hidden="true">
          <rect x="110" y="95" width="230" height="82" stroke={strokePrimary} strokeWidth="1.2" />
          <rect x="136" y="124" width="142" height="5" fill={strokePrimary} />
          <rect x="136" y="140" width="98" height="4" fill={strokePrimary} opacity="0.65" />
          <rect x="295" y="210" width="235" height="90" stroke={strokeAccent} strokeWidth="1.2" />
          <rect x="322" y="242" width="164" height="5" fill={strokeAccent} opacity="0.82" />
          <rect x="322" y="258" width="122" height="4" fill={strokePrimary} />
          <path d="M260 177L330 210" stroke={strokeSage} strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="260" cy="177" r="4" fill={strokeSage} />
          <circle cx="330" cy="210" r="4" fill={strokeAccent} />
        </svg>
      );

    case "editorial":
    default:
      return (
        <svg className="project-art__svg" viewBox="0 0 640 400" fill="none" aria-hidden="true">
          <rect x="96" y="56" width="176" height="288" stroke={strokePrimary} strokeWidth="1.1" />
          <rect x="296" y="56" width="248" height="170" stroke={strokeAccent} strokeWidth="1.2" />
          <rect x="296" y="248" width="116" height="96" stroke={strokeSage} strokeWidth="1.1" />
          <rect x="428" y="248" width="116" height="96" stroke={strokePrimary} strokeWidth="1.1" />
          <line x1="120" y1="308" x2="248" y2="308" stroke={strokeAccent} strokeWidth="1.2" />
          <line x1="120" y1="322" x2="196" y2="322" stroke={strokePrimary} strokeWidth="1" />
        </svg>
      );
  }
}
