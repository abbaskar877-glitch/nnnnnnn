import { Stethoscope } from "lucide-react";
import { MEDICAL_ICONS } from "../lib/medicalIcons";
import type { SpecialtyDomain } from "../lib/queries";
import { cn } from "../lib/utils";

export type HomeShortcutId =
  | "level-zero"
  | "words"
  | "sentences"
  | "stories"
  | "specialties"
  | "cartoons"
  | "school"
  | "review"
  | "ai-coach"
  | "ni-na-call"
  | "top-300"
  | "sign-language"
  | "speaking-videos";

function ShortcutSvg3D({ id }: { id: HomeShortcutId }) {
  switch (id) {
    case "level-zero":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* Monochrome / Theme-Matched 3D Isometric Alphabet Cube */}
          <path d="M18 4.5L30 11L18 17.5L6 11L18 4.5Z" fill="currentColor" fillOpacity="0.96" />
          <path d="M6 11L18 17.5V31L6 24.5V11Z" fill="currentColor" fillOpacity="0.62" />
          <path d="M30 11L18 17.5V31L30 24.5V11Z" fill="currentColor" fillOpacity="0.34" />
          <path
            d="M15.4 13L18 8.8L20.6 13M16.3 11.7H19.7"
            stroke="var(--secondary)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "words":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Dictionary Book */}
          <rect x="6.5" y="6.5" width="21" height="24" rx="3.5" fill="currentColor" fillOpacity="0.32" />
          <rect x="9" y="5" width="20" height="23.5" rx="3.5" fill="currentColor" fillOpacity="0.95" />
          <rect x="9" y="5" width="4" height="23.5" rx="2" fill="var(--secondary)" fillOpacity="0.35" />
          <path d="M22 5V13.5L24 11.8L26 13.5V5H22Z" fill="var(--secondary)" fillOpacity="0.7" />
          <text
            x="19.8"
            y="21.2"
            textAnchor="middle"
            fill="var(--secondary)"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            Aa
          </text>
        </svg>
      );

    case "sentences":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* Layered 3D Speech Bubbles */}
          <rect x="11.5" y="6" width="19.5" height="13.5" rx="4.5" fill="currentColor" fillOpacity="0.36" />
          <path d="M26 18.5L29.5 22V17H25L26 18.5Z" fill="currentColor" fillOpacity="0.36" />
          <rect x="5" y="12" width="21" height="15" rx="5" fill="currentColor" fillOpacity="0.96" />
          <path d="M10 26L6.5 30V25H11L10 26Z" fill="currentColor" fillOpacity="0.96" />
          <rect x="9" y="16.8" width="12.5" height="2.2" rx="1.1" fill="var(--secondary)" />
          <rect x="9" y="21" width="8.5" height="2.2" rx="1.1" fill="var(--secondary)" fillOpacity="0.65" />
        </svg>
      );

    case "stories":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* Open 3D Storybook */}
          <path
            d="M5 10C5 8.5 6.2 7.5 7.7 7.8C11.5 8.6 15.2 9.4 18 11.2C20.8 9.4 24.5 8.6 28.3 7.8C29.8 7.5 31 8.5 31 10V26.5C31 27.6 30.1 28.5 29 28.3C25 27.6 21 28.2 18 30C15 28.2 11 27.6 7 28.3C5.9 28.5 5 27.6 5 26.5V10Z"
            fill="currentColor"
            fillOpacity="0.32"
          />
          <path
            d="M6.5 9C6.5 7.9 7.5 7.1 8.6 7.3C12.2 8 15.5 8.8 18 10.6V28.2C15.2 26.6 11.4 26 7.8 26.6C7 26.7 6.5 26.1 6.5 25.3V9Z"
            fill="currentColor"
            fillOpacity="0.96"
          />
          <path
            d="M29.5 9C29.5 7.9 28.5 7.1 27.4 7.3C23.8 8 20.5 8.8 18 10.6V28.2C20.8 26.6 24.6 26 28.2 26.6C29 26.7 29.5 26.1 29.5 25.3V9Z"
            fill="currentColor"
            fillOpacity="0.72"
          />
          <path
            d="M9.5 13.5C11.8 13.8 13.8 14.3 15.4 15.1M9.5 17.5C11.8 17.8 13.8 18.3 15.4 19.1"
            stroke="var(--secondary)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M26.5 13.5C24.2 13.8 22.2 14.3 20.6 15.1M26.5 17.5C24.2 17.8 22.2 18.3 20.6 19.1"
            stroke="var(--secondary)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "specialties":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Stacked Precision Layers */}
          <path d="M18 5L30 11.2L18 17.4L6 11.2L18 5Z" fill="currentColor" fillOpacity="0.96" />
          <path
            d="M7.5 17.2L18 22.6L28.5 17.2L30 18L18 24.2L6 18L7.5 17.2Z"
            fill="currentColor"
            fillOpacity="0.62"
          />
          <path
            d="M7.5 22.5L18 27.9L28.5 22.5L30 23.3L18 29.5L6 23.3L7.5 22.5Z"
            fill="currentColor"
            fillOpacity="0.34"
          />
          <circle cx="18" cy="11.2" r="2.4" fill="var(--secondary)" />
        </svg>
      );

    case "cartoons":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Cinema Screen */}
          <rect x="6.5" y="11" width="24" height="18" rx="4.5" fill="currentColor" fillOpacity="0.34" />
          <rect x="5" y="9.8" width="24" height="17" rx="4.5" fill="currentColor" fillOpacity="0.96" />
          <path d="M7.5 9.8L11.5 5.5H16L12 9.8H7.5Z" fill="currentColor" fillOpacity="0.55" />
          <path d="M15.5 9.8L19.5 5.5H24L20 9.8H15.5Z" fill="currentColor" fillOpacity="0.82" />
          <path
            d="M14.8 14.1C14.8 13.5 15.5 13.1 16 13.5L22 17.5C22.5 17.8 22.5 18.6 22 18.9L16 22.9C15.5 23.2 14.8 22.9 14.8 22.2V14.1Z"
            fill="var(--secondary)"
          />
        </svg>
      );

    case "school":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Graduation Cap */}
          <path
            d="M10 18.5V24.5C10 26.8 13.6 28.5 18 28.5C22.4 28.5 26 26.8 26 24.5V18.5L18 22.2L10 18.5Z"
            fill="currentColor"
            fillOpacity="0.48"
          />
          <path d="M18 7L32 13.8L18 20.6L4 13.8L18 7Z" fill="currentColor" fillOpacity="0.96" />
          <circle cx="18" cy="13.8" r="2" fill="var(--secondary)" />
          <path d="M29 15.2V23.5" stroke="currentColor" strokeOpacity="0.85" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="29" cy="24.5" r="2" fill="currentColor" fillOpacity="0.92" />
        </svg>
      );

    case "review":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Layered Memory Flashcards */}
          <rect
            x="10.5"
            y="6"
            width="18.5"
            height="21.5"
            rx="4"
            transform="rotate(8 10.5 6)"
            fill="currentColor"
            fillOpacity="0.34"
          />
          <rect x="6" y="8" width="20" height="22" rx="4" fill="currentColor" fillOpacity="0.96" />
          <path
            d="M16 12.8L17.6 16.1L21.3 16.6L18.6 19.2L19.3 22.9L16 21.1L12.7 22.9L13.4 19.2L10.7 16.6L14.4 16.1L16 12.8Z"
            fill="var(--secondary)"
          />
        </svg>
      );

    case "ai-coach":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Studio Voice Coach Mic */}
          <rect x="13" y="6" width="10" height="15" rx="5" fill="currentColor" fillOpacity="0.96" />
          <rect x="15.5" y="10" width="5" height="2" rx="1" fill="var(--secondary)" />
          <rect x="15.5" y="14" width="5" height="2" rx="1" fill="var(--secondary)" fillOpacity="0.7" />
          <path
            d="M10 16.5C10 20.9 13.6 24.5 18 24.5C22.4 24.5 26 20.9 26 16.5"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M18 24.5V29.5M13.5 29.5H22.5"
            stroke="currentColor"
            strokeOpacity="0.9"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ni-na-call":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Voice Call Handset + Dual Waves */}
          <path
            d="M9.6 8.2C10.5 7.3 12 7.4 12.8 8.3L15.1 11.1C15.8 11.9 15.7 13.1 14.9 13.8L13.5 15.1C14.8 17.6 16.9 19.7 19.4 21L20.7 19.6C21.4 18.8 22.6 18.7 23.4 19.4L26.2 21.7C27.1 22.5 27.2 24 26.3 24.9L24.5 26.7C22.9 28.3 20.5 28.8 18.4 27.9C13.5 25.8 9.2 21.5 7.1 16.6C6.2 14.5 6.7 12.1 8.3 10.5L9.6 8.2Z"
            fill="currentColor"
            fillOpacity="0.96"
          />
          <path
            d="M21 9.2C23.9 9.7 26.3 12.1 26.8 15"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M21.5 5.6C26.2 6.3 29.7 9.8 30.4 14.5"
            stroke="currentColor"
            strokeOpacity="0.38"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case "top-300":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Championship Trophy */}
          <path
            d="M11 7H25V14.5C25 18.6 21.9 21.8 18 21.8C14.1 21.8 11 18.6 11 14.5V7Z"
            fill="currentColor"
            fillOpacity="0.96"
          />
          <path
            d="M11 9.5H7.2C6.4 9.5 5.8 10.2 5.9 11C6.2 13.7 8.1 15.8 11 16.2"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M25 9.5H28.8C29.6 9.5 30.2 10.2 30.1 11C29.8 13.7 27.9 15.8 25 16.2"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <rect x="16.2" y="21.5" width="3.6" height="5" fill="currentColor" fillOpacity="0.72" />
          <rect x="11.5" y="26.5" width="13" height="3.5" rx="1.5" fill="currentColor" fillOpacity="0.94" />
          <path
            d="M18 10.5L19.1 12.8L21.6 13.1L19.8 14.8L20.2 17.3L18 16.1L15.8 17.3L16.2 14.8L14.4 13.1L16.9 12.8L18 10.5Z"
            fill="var(--secondary)"
          />
        </svg>
      );

    case "sign-language":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Expressive Open Hand */}
          <path
            d="M11 17V9.5C11 8.5 11.8 7.8 12.7 7.8C13.6 7.8 14.3 8.5 14.3 9.5V16H15.2V7.2C15.2 6.2 16 5.5 16.9 5.5C17.8 5.5 18.6 6.2 18.6 7.2V16H19.5V8.4C19.5 7.4 20.3 6.7 21.2 6.7C22.1 6.7 22.9 7.4 22.9 8.4V17H23.8V11.2C23.8 10.3 24.5 9.6 25.4 9.6C26.3 9.6 27 10.3 27 11.2V21.5C27 26.2 23.4 29.8 18.6 29.8H17.2C13.4 29.8 10.3 27.1 9.4 23.4L7.7 17.3C7.4 16.3 8 15.3 9 15C10 14.7 10.9 15.3 11 16.3V17Z"
            fill="currentColor"
            fillOpacity="0.95"
          />
          <path
            d="M14.5 21.8C16.2 20.8 19.6 20.8 21.6 21.9"
            stroke="var(--secondary)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case "speaking-videos":
      return (
        <svg
          viewBox="0 0 36 36"
          className="size-6 text-foreground drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.22)]"
          fill="none"
        >
          {/* 3D Video Speech Bubble + Play */}
          <rect x="6" y="8" width="24" height="17" rx="5" fill="currentColor" fillOpacity="0.96" />
          <path d="M12 24.5L8.5 29V23.5H13L12 24.5Z" fill="currentColor" fillOpacity="0.96" />
          <path
            d="M15.2 13.1C15.2 12.5 15.9 12.2 16.4 12.5L21.8 15.9C22.3 16.2 22.3 16.9 21.8 17.2L16.4 20.6C15.9 20.9 15.2 20.6 15.2 20V13.1Z"
            fill="var(--secondary)"
          />
        </svg>
      );
  }
}

export function HomeShortcutIcon3D({
  id,
  size = "md",
  className,
}: {
  id: HomeShortcutId;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-2xl border border-foreground/10 transition-transform duration-200 group-hover:scale-[1.05] group-active:scale-95",
        size === "lg" ? "size-12" : "size-10",
        className,
      )}
      style={{
        background:
          "linear-gradient(160deg, color-mix(in oklab, var(--secondary) 86%, white 14%) 0%, var(--secondary) 60%, color-mix(in oklab, var(--secondary) 86%, black 14%) 100%)",
        boxShadow:
          "0 3px 0 color-mix(in oklab, var(--secondary) 64%, black 36%), 0 6px 14px -6px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.22)",
      }}
    >
      <span
        className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-t-xl opacity-25"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)",
        }}
      />
      <span className="relative z-10 grid place-items-center">
        <ShortcutSvg3D id={id} />
      </span>
    </span>
  );
}

export function SpecialtyIcon3D({
  specialtyId,
  size = "md",
  className,
}: {
  specialtyId: string;
  domain?: SpecialtyDomain;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const Icon = MEDICAL_ICONS[specialtyId] ?? Stethoscope;

  const dims =
    size === "lg"
      ? "size-12 rounded-2xl"
      : size === "md"
        ? "size-10 rounded-xl"
        : size === "sm"
          ? "size-9 rounded-xl"
          : "size-7 rounded-lg";
  const iconDims =
    size === "lg"
      ? "size-6"
      : size === "md"
        ? "size-5"
        : size === "sm"
          ? "size-[18px]"
          : "size-3.5";
  const lipHeight =
    size === "lg" ? "3.5px" : size === "md" ? "3px" : size === "sm" ? "2.5px" : "2px";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden border border-foreground/10 transition-transform duration-200 group-hover:scale-[1.05] group-active:scale-95",
        dims,
        className,
      )}
      style={{
        background:
          "linear-gradient(160deg, color-mix(in oklab, var(--secondary) 86%, white 14%) 0%, var(--secondary) 60%, color-mix(in oklab, var(--secondary) 86%, black 14%) 100%)",
        boxShadow: `0 ${lipHeight} 0 color-mix(in oklab, var(--secondary) 64%, black 36%), 0 6px 14px -6px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22)`,
      }}
    >
      <span
        className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-t-xl opacity-25"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)",
        }}
      />
      <span className="relative z-10 grid place-items-center text-foreground">
        <Icon
          className={cn(iconDims, "absolute translate-y-[1.5px] opacity-25")}
          strokeWidth={2.4}
        />
        <Icon
          className={cn(
            iconDims,
            "relative drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.2)]",
          )}
          fill="currentColor"
          fillOpacity={0.14}
          strokeWidth={2}
        />
      </span>
    </span>
  );
}
