import React, { useId } from "react";

export type NovaCatMood = "idle" | "wave" | "megaphone" | "notebook" | "happy" | "peek";

interface NovaCatMascotProps {
  mood?: NovaCatMood;
  size?: number;
  lookX?: number;
  lookY?: number;
  blink?: boolean;
  /** True 3D Y-axis rotation in degrees when driven externally or hovered */
  turnY?: number;
  external3d?: boolean;
  className?: string;
}

/**
 * Realistic 3D-sculpted spherical dark-navy & white mascot figurine.
 * - Volumetric multi-layer 3D shell (back sphere + mid core + studio-lit front sphere)
 *   so it reads as a true round 3D creature from any angle (never a flat 2D sticker image).
 * - Zero SVG <filter>s for silky-smooth 60fps performance on mobile.
 * - Strictly zero <text> elements and nameless by design.
 */
export const NovaCatMascot = React.memo(function NovaCatMascot({
  mood = "idle",
  size = 64,
  lookX = 0,
  lookY = 0,
  blink = false,
  turnY = 0,
  external3d = false,
  className,
}: NovaCatMascotProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const bodyGradId = `nc3-body-${uid}`;
  const rimGradId = `nc3-rim-${uid}`;
  const earGradId = `nc3-ear-${uid}`;
  const earInnerId = `nc3-earin-${uid}`;
  const limbGradId = `nc3-limb-${uid}`;
  const eyeShadeId = `nc3-eye-${uid}`;
  const shadowGradId = `nc3-sh-${uid}`;

  const clampLookX = Math.max(-2.6, Math.min(2.6, lookX));
  const clampLookY = Math.max(-2.2, Math.min(2.2, lookY));

  if (mood === "peek") {
    return (
      <svg
        width={size}
        height={Math.round(size * 0.62)}
        viewBox="0 0 120 74"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <radialGradient id={bodyGradId} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#262B4E" />
            <stop offset="42%" stopColor="#121528" />
            <stop offset="82%" stopColor="#090B16" />
            <stop offset="100%" stopColor="#05060D" />
          </radialGradient>
        </defs>

        {/* Sculpted 3D peeking head & ears */}
        <path
          d="M27 33 L21 10 C20 6 24 4 28 7 L47 21 C53 19 67 19 73 21 L92 7 C96 4 100 6 99 10 L93 33 C101 41 105 53 105 69 L15 69 C15 53 19 41 27 33 Z"
          fill={`url(#${bodyGradId})`}
          stroke="rgba(148,163,184,0.22)"
          strokeWidth="1.2"
        />
        <ellipse cx="47" cy="30" rx="18" ry="6" fill="rgba(255,255,255,0.08)" />
        {/* Inner ear depth */}
        <path d="M27 25 L25 12 L38 21 Z" fill="#E2E8F0" />
        <path d="M93 25 L95 12 L82 21 Z" fill="#E2E8F0" />

        {/* Domed glossy eyes */}
        <ellipse cx="45" cy="49" rx="12" ry="12.5" fill="#FFFFFF" />
        <ellipse cx="75" cy="49" rx="12" ry="12.5" fill="#FFFFFF" />
        <circle cx={46 + clampLookX * 0.7} cy={49 + clampLookY * 0.6} r="7.8" fill="#05060B" />
        <circle cx={74 + clampLookX * 0.7} cy={49 + clampLookY * 0.6} r="7.8" fill="#05060B" />
        <circle cx={43.2 + clampLookX * 0.7} cy={45.8 + clampLookY * 0.6} r="2.7" fill="#FFFFFF" />
        <circle cx={71.2 + clampLookX * 0.7} cy={45.8 + clampLookY * 0.6} r="2.7" fill="#FFFFFF" />
        <circle cx={48.6 + clampLookX * 0.7} cy={52 + clampLookY * 0.6} r="1.2" fill="#FFFFFF" />
        <circle cx={76.6 + clampLookX * 0.7} cy={52 + clampLookY * 0.6} r="1.2" fill="#FFFFFF" />

        <ellipse cx="60" cy="57" rx="2.6" ry="1.8" fill="#FFFFFF" />
      </svg>
    );
  }

  const isNotebook = mood === "notebook";
  const isMegaphone = mood === "megaphone";
  const isWave = mood === "wave";
  const isHappy = mood === "happy";

  return (
    <div
      className={
        className
          ? `relative inline-flex items-center justify-center select-none ${className}`
          : "relative inline-flex items-center justify-center select-none"
      }
      style={{
        width: size,
        height: size,
        perspective: external3d ? undefined : "520px",
        transformStyle: "preserve-3d",
      }}
      aria-hidden="true"
    >
      <div
        className="relative"
        style={{
          width: size,
          height: size,
          transformStyle: "preserve-3d",
          transform: external3d ? undefined : `rotateY(${turnY.toFixed(1)}deg)`,
        }}
      >
        {/* 1. Rear 3D Sphere Shell (creates tangible volumetric roundness when turning) */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 140 140"
          fill="none"
          className="pointer-events-none absolute inset-0 overflow-visible"
          style={{
            transform: "translateZ(-6px) rotateY(180deg)",
            backfaceVisibility: "hidden",
          }}
        >
          <path d="M35 46 L27 20 C26 15 31 13 36 17 L56 32 Z" fill="#0C0E1B" />
          <path d="M105 46 L113 20 C114 15 109 13 104 17 L84 32 Z" fill="#0C0E1B" />
          {/* Cute tiny rear cat tail */}
          <path
            d="M70 96 C88 96 102 88 104 76"
            stroke="#16192E"
            strokeWidth="8.5"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="70" cy="72" rx="45" ry="42" fill="#0D0F1E" stroke="#222645" strokeWidth="1.2" />
          <ellipse cx="56" cy="48" rx="22" ry="12" fill="rgba(255,255,255,0.06)" />
          <path d="M44 106 L44 118 C44 122 57 122 57 117 L57 107 Z" fill="#080912" />
          <path d="M83 107 L83 117 C83 122 96 122 96 118 L96 106 Z" fill="#080912" />
        </svg>

        {/* 2. Solid 3D Mid-Sphere Thickness Core (eliminates any flat paper edge!) */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 140 140"
          fill="none"
          className="pointer-events-none absolute inset-0 overflow-visible"
          style={{
            transform: "translateZ(-3px)",
            backfaceVisibility: "visible",
          }}
        >
          <path d="M35 46 L27 20 C26 15 31 13 36 17 L56 32 Z" fill="#0A0C18" />
          <path d="M105 46 L113 20 C114 15 109 13 104 17 L84 32 Z" fill="#0A0C18" />
          <ellipse cx="70" cy="72" rx="45" ry="42" fill="#0A0C18" />
        </svg>

        {/* 3. Front Studio-Lit 3D Volumetric Spherical Cat */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 140 140"
          fill="none"
          className="relative overflow-visible"
          style={{
            transform: "translateZ(0px)",
            backfaceVisibility: "hidden",
          }}
        >
          <defs>
            {/* Studio-lit spherical body shader: soft top-left key light -> deep velvet core -> subtle rim */}
            <radialGradient id={bodyGradId} cx="34%" cy="26%" r="74%" fx="30%" fy="20%">
              <stop offset="0%" stopColor="#2B3057" />
              <stop offset="28%" stopColor="#1B1F3A" />
              <stop offset="66%" stopColor="#0E101E" />
              <stop offset="100%" stopColor="#06070F" />
            </radialGradient>
            {/* Subtle cool ambient bounce rim around lower-right curve */}
            <linearGradient id={rimGradId} x1="15%" y1="15%" x2="85%" y2="85%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="50%" stopColor="rgba(148,163,184,0.06)" />
              <stop offset="100%" stopColor="rgba(129,140,248,0.26)" />
            </linearGradient>
            <linearGradient id={earGradId} x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#24284A" />
              <stop offset="60%" stopColor="#121426" />
              <stop offset="100%" stopColor="#080912" />
            </linearGradient>
            <linearGradient id={earInnerId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <radialGradient id={limbGradId} cx="35%" cy="28%" r="75%">
              <stop offset="0%" stopColor="#232747" />
              <stop offset="65%" stopColor="#0E101E" />
              <stop offset="100%" stopColor="#06070E" />
            </radialGradient>
            <radialGradient id={eyeShadeId} cx="40%" cy="32%" r="70%">
              <stop offset="68%" stopColor="#FFFFFF" />
              <stop offset="92%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </radialGradient>
            <radialGradient id={shadowGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(3,5,12,0.52)" />
              <stop offset="70%" stopColor="rgba(3,5,12,0.18)" />
              <stop offset="100%" stopColor="rgba(3,5,12,0)" />
            </radialGradient>
          </defs>

          {/* Soft Ground Contact Shadow (lightweight radial gradient, zero filter lag) */}
          <ellipse cx="70" cy="123" rx="34" ry="7.5" fill={`url(#${shadowGradId})`} />

          <g transform={isNotebook ? "rotate(-4 70 74) translate(0 -2)" : undefined}>
            {/* Subtle playful tail tip curling cleanly behind body */}
            <path
              d="M107 95 C119 94 126 85 123 76"
              stroke={`url(#${limbGradId})`}
              strokeWidth="7.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Sculpted 3D Ears */}
            <path
              d="M35 46 L27 20 C26 15 31 13 36 17 L56 32 Z"
              fill={`url(#${earGradId})`}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="0.9"
            />
            <path
              d="M105 46 L113 20 C114 15 109 13 104 17 L84 32 Z"
              fill={`url(#${earGradId})`}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="0.9"
            />
            {/* Recessed inner-ear triangles */}
            <path d="M35 40 L31 22 L47 33 Z" fill={`url(#${earInnerId})`} />
            <path d="M105 40 L109 22 L93 33 Z" fill={`url(#${earInnerId})`} />

            {/* 3D Stubby Rounded Feet */}
            <path
              d="M44 106 L44 118 C44 122 57 122 57 117 L57 107 Z"
              fill={`url(#${limbGradId})`}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.8"
            />
            <path
              d={
                isNotebook
                  ? "M83 106 L89 116 C92 120 102 115 99 110 L93 101 Z"
                  : "M83 107 L83 117 C83 122 96 122 96 118 L96 106 Z"
              }
              fill={`url(#${limbGradId})`}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.8"
            />

            {/* Main Plump 3D Sphere Body */}
            <ellipse
              cx="70"
              cy="72"
              rx="45"
              ry="42"
              fill={`url(#${bodyGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="1.2"
            />

            {/* Soft 3D Studio Key-Light Specular Sheen & Cheek Volume */}
            <ellipse
              cx="53"
              cy="43"
              rx="23"
              ry="10.5"
              transform="rotate(-14 53 43)"
              fill="rgba(255,255,255,0.09)"
            />
            <ellipse
              cx="89"
              cy="94"
              rx="19"
              ry="7"
              transform="rotate(-24 89 94)"
              fill="rgba(165,180,252,0.07)"
            />

            {/* Left Arm */}
            {isMegaphone ? (
              <path
                d="M31 78 L16 76 C11 75 10 84 15 86 L31 88 Z"
                fill={`url(#${limbGradId})`}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.8"
              />
            ) : isHappy ? (
              <path
                d="M31 67 L17 56 C12 52 6 59 12 65 L27 77 Z"
                fill={`url(#${limbGradId})`}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.8"
              />
            ) : isWave ? (
              <path
                d="M29 76 L15 88 C11 91 16 98 22 94 L35 83 Z"
                fill={`url(#${limbGradId})`}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.8"
              />
            ) : (
              <path
                d="M29 74 L14 82 C9 85 13 94 19 91 L33 84 Z"
                fill={`url(#${limbGradId})`}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.8"
              />
            )}

            {/* Right Arm */}
            {isWave ? (
              <g>
                <path
                  d="M106 70 L122 55 C127 50 134 57 129 63 L113 78 Z"
                  fill={`url(#${limbGradId})`}
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="0.8"
                />
                <circle cx="126.5" cy="59.5" r="2.2" fill="#F8FAFC" opacity="0.92" />
                <circle cx="124" cy="55.5" r="1.2" fill="#F8FAFC" opacity="0.92" />
                <circle cx="127.5" cy="55" r="1.2" fill="#F8FAFC" opacity="0.92" />
                <circle cx="130" cy="57.2" r="1.2" fill="#F8FAFC" opacity="0.92" />
              </g>
            ) : isNotebook ? (
              <path
                d="M107 72 L120 65 C125 62 129 69 124 74 L111 81 Z"
                fill={`url(#${limbGradId})`}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.8"
              />
            ) : isHappy ? (
              <path
                d="M109 67 L123 56 C128 52 134 59 128 65 L113 77 Z"
                fill={`url(#${limbGradId})`}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.8"
              />
            ) : (
              <path
                d="M111 74 L126 82 C131 85 127 94 121 91 L107 84 Z"
                fill={`url(#${limbGradId})`}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.8"
              />
            )}

            {/* Curved Whiskers hugging 3D cheek sphere */}
            <g stroke="#F8FAFC" strokeWidth="1.9" strokeLinecap="round" opacity="0.92">
              <path d="M36 77 Q30 75.5 24 75" fill="none" />
              <path d="M36 82 Q30 82.5 23.5 83.8" fill="none" />
              <path d="M37 87 Q31 89 26 92" fill="none" />
              <path d="M104 77 Q110 75.5 116 75" fill="none" />
              <path d="M104 82 Q110 82.5 116.5 83.8" fill="none" />
              <path d="M103 87 Q109 89 114 92" fill="none" />
            </g>

            {/* Subtle eye socket occlusion shadow for realistic 3D depth */}
            <ellipse cx="51" cy="61.5" rx="15.8" ry="16" fill="rgba(4,6,14,0.38)" />
            <ellipse cx="89" cy="61.5" rx="15.8" ry="16" fill="rgba(4,6,14,0.38)" />

            {/* Large Domed Glassy 3D Eyes */}
            {blink ? (
              <g stroke="#F8FAFC" strokeWidth="3.2" strokeLinecap="round">
                <path d="M40 61 Q51 54 61 61" fill="none" />
                <path d="M79 61 Q89 54 100 61" fill="none" />
              </g>
            ) : isHappy ? (
              <g>
                <ellipse cx="51" cy="60" rx="14.5" ry="15" fill={`url(#${eyeShadeId})`} />
                <ellipse cx="89" cy="60" rx="14.5" ry="15" fill={`url(#${eyeShadeId})`} />
                <path
                  d="M42 61 Q51 50 60 61"
                  fill="none"
                  stroke="#05060B"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M80 61 Q89 50 98 61"
                  fill="none"
                  stroke="#05060B"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                <ellipse cx="51" cy="60" rx="14.5" ry="15.2" fill={`url(#${eyeShadeId})`} />
                <ellipse cx="89" cy="60" rx="14.5" ry="15.2" fill={`url(#${eyeShadeId})`} />
                {/* Iris ring + glossy obsidian pupil */}
                <circle cx={52.2 + clampLookX} cy={60.5 + clampLookY} r="10.2" fill="#171C36" />
                <circle cx={87.8 + clampLookX} cy={60.5 + clampLookY} r="10.2" fill="#171C36" />
                <circle cx={52.2 + clampLookX} cy={60.5 + clampLookY} r="8.6" fill="#04050A" />
                <circle cx={87.8 + clampLookX} cy={60.5 + clampLookY} r="8.6" fill="#04050A" />
                {/* Crisp 3D glassy specular reflections */}
                <circle cx={48.6 + clampLookX} cy={56.2 + clampLookY} r="3.4" fill="#FFFFFF" />
                <circle cx={84.2 + clampLookX} cy={56.2 + clampLookY} r="3.4" fill="#FFFFFF" />
                <circle cx={55.5 + clampLookX} cy={64.6 + clampLookY} r="1.35" fill="#FFFFFF" opacity="0.92" />
                <circle cx={91.1 + clampLookX} cy={64.6 + clampLookY} r="1.35" fill="#FFFFFF" opacity="0.92" />
              </g>
            )}

            {/* 3D Sculpted Nose */}
            <path
              d="M67 68.5 C67 67 73 67 73 68.5 C73 70.6 71.2 72 70 72 C68.8 72 67 70.6 67 68.5 Z"
              fill="#FFFFFF"
            />

            {/* Mouth */}
            {isMegaphone || isNotebook ? (
              <g>
                <path d="M64 74 Q67 76.5 70 74 Q73 76.5 76 74" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" fill="none" />
                <path d="M65.5 75.5 C65.5 82 74.5 82 74.5 75.5 Z" fill="#05060B" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
                <ellipse cx="70" cy="79.2" rx="2.7" ry="1.4" fill="#F28B9F" />
              </g>
            ) : (
              <path
                d="M64.8 74.2 Q67.4 77.6 70 74.4 Q72.6 77.6 75.2 74.2"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            )}

            {/* 3D Shaded Megaphone Prop */}
            {isMegaphone && (
              <g>
                <path
                  d="M23 89 L21 100 C20.5 102.5 26.5 103.5 27.5 100 L30 88 Z"
                  fill="#E2E8F0"
                  stroke="#0E101E"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M44 66 L13 53 L14 96 L44 83 Z"
                  fill="#F8FAFC"
                  stroke="#1E293B"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <ellipse cx="13.5" cy="74.5" rx="6.2" ry="20.5" fill="#181A2F" stroke="#F8FAFC" strokeWidth="1.8" />
                <ellipse cx="14.2" cy="74.5" rx="3.4" ry="13.5" fill="#06070F" />
                <path d="M36 69 L36 80 L43 82 L43 67 Z" fill="#181A2F" />
                <g stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" opacity="0.88">
                  <line x1="6" y1="62" x2="1" y2="57" />
                  <line x1="4" y1="74" x2="-1" y2="74" />
                  <line x1="6" y1="86" x2="1" y2="91" />
                </g>
              </g>
            )}

            {/* 3D Shaded Spiral Notebook Prop */}
            {isNotebook && (
              <g transform="rotate(-14 118 51)">
                <rect
                  x="105"
                  y="34"
                  width="27"
                  height="34"
                  rx="4"
                  fill="#F8FAFC"
                  stroke="#1E293B"
                  strokeWidth="1.8"
                />
                <g stroke="#0E101E" strokeWidth="1.9" strokeLinecap="round">
                  <path d="M110 31.5 C109 34 111.5 36.5 112.5 34" fill="none" />
                  <path d="M116 31.5 C115 34 117.5 36.5 118.5 34" fill="none" />
                  <path d="M122 31.5 C121 34 123.5 36.5 124.5 34" fill="none" />
                  <path d="M128 31.5 C127 34 129.5 36.5 130.5 34" fill="none" />
                </g>
                <g stroke="#94A3B8" strokeWidth="1.7" strokeLinecap="round">
                  <line x1="110" y1="43" x2="127" y2="43" />
                  <line x1="110" y1="49" x2="125" y2="49" />
                  <line x1="110" y1="55" x2="122" y2="55" />
                </g>
              </g>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
});
