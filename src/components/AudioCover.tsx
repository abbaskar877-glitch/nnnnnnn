import { Headphones } from "lucide-react";
import { cn } from "../lib/utils";

const AUDIO_CARD_PALETTES = [
  {
    bg: "linear-gradient(180deg, #2D4A4E 0%, #162629 100%)",
    border: "rgba(255, 255, 255, 0.14)",
  },
  {
    bg: "linear-gradient(180deg, #4B3856 0%, #24192B 100%)",
    border: "rgba(255, 255, 255, 0.14)",
  },
  {
    bg: "linear-gradient(180deg, #2F435A 0%, #182330 100%)",
    border: "rgba(255, 255, 255, 0.14)",
  },
  {
    bg: "linear-gradient(180deg, #564536 0%, #292018 100%)",
    border: "rgba(255, 255, 255, 0.14)",
  },
  {
    bg: "linear-gradient(180deg, #2F5246 0%, #172923 100%)",
    border: "rgba(255, 255, 255, 0.14)",
  },
  {
    bg: "linear-gradient(180deg, #593D49 0%, #2B1C23 100%)",
    border: "rgba(255, 255, 255, 0.14)",
  },
] as const;

const WAVE_BARS = [0.42, 0.78, 0.55, 0.98, 0.62, 0.85, 0.46] as const;

function hashAudioSeed(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return h;
}

function formatShortTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface AudioCoverProps {
  id: string;
  title: string;
  arabicTitle: string;
  cefrCode: string;
  episodeNumber: number;
  durationSec?: number;
  variant?: "card" | "compact";
  size?: "sm" | "md";
  isPlaying?: boolean;
  className?: string;
}

export function AudioCover({
  id,
  title,
  arabicTitle,
  cefrCode,
  episodeNumber,
  durationSec = 600,
  variant = "card",
  size = "sm",
  isPlaying = false,
  className,
}: AudioCoverProps) {
  const palette = AUDIO_CARD_PALETTES[hashAudioSeed(`${id}:${title}`) % AUDIO_CARD_PALETTES.length];
  const epTag = String(episodeNumber).padStart(2, "0");

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "relative flex aspect-[3/4] shrink-0 flex-col items-center justify-between overflow-hidden rounded-2xl p-2.5 text-white shadow-sm",
          className,
        )}
        style={{
          background: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        <div className="flex w-full items-center justify-between text-[10px] font-bold text-white/85">
          <Headphones className="size-3.5 text-white/80" />
          <span dir="ltr" className="font-display tracking-wide tabular-nums">
            {cefrCode}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="relative flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5"
        >
          <div className="flex h-6 items-end gap-[2.5px]">
            {WAVE_BARS.slice(0, 5).map((ratio, idx) => (
              <span
                key={idx}
                className={cn(
                  "w-[2.5px] rounded-full bg-white/85 transition-all duration-300",
                  isPlaying && "animate-pulse",
                )}
                style={{
                  height: `${Math.round(ratio * (isPlaying ? 22 : 17))}px`,
                  animationDelay: isPlaying ? `${idx * 100}ms` : undefined,
                }}
              />
            ))}
          </div>
        </div>

        <span
          dir="ltr"
          className="font-display text-[10px] font-semibold text-white/80 tabular-nums"
        >
          {formatShortTime(durationSec)}
        </span>
      </div>
    );
  }

  const isSm = size === "sm";

  return (
    <div
      className={cn(
        "relative flex aspect-[3/4] shrink-0 flex-col justify-between overflow-hidden text-start text-white shadow-sm",
        isSm ? "rounded-xl p-2.5" : "rounded-2xl p-3.5",
        className,
      )}
      style={{
        background: palette.bg,
        border: `1px solid ${palette.border}`,
      }}
    >
      {/* Top Row: Audio Mark + Level/Episode */}
      <div className="relative z-10 flex items-center justify-between gap-1 text-white/85">
        <span className="inline-flex items-center gap-1">
          <Headphones className={isSm ? "size-3.5" : "size-4"} />
        </span>
        <span
          dir="ltr"
          className={cn(
            "font-display font-bold tracking-wide tabular-nums",
            isSm ? "text-[10px]" : "text-[11px]",
          )}
        >
          {cefrCode} · {epTag}
        </span>
      </div>

      {/* Acoustic Centerpiece: Sound Ring + Equalizer Bars (Unmistakably Audio, Zero Photos) */}
      <div aria-hidden="true" className="relative z-10 flex flex-1 items-center justify-center">
        <div
          className={cn(
            "flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04]",
            isSm ? "size-14" : "size-20",
          )}
        >
          <div className={cn("flex items-center gap-[3px]", isSm ? "h-6" : "h-9")}>
            {WAVE_BARS.map((ratio, idx) => (
              <span
                key={idx}
                className="w-[2.5px] rounded-full bg-white/85"
                style={{
                  height: `${Math.round(ratio * (isSm ? 22 : 32))}px`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: Episode Title + Quiet Audio Submeta */}
      <div className="relative z-10 min-w-0">
        <p
          dir="auto"
          className={cn(
            "line-clamp-2 font-bold leading-snug text-white",
            isSm ? "text-[11px]" : "text-[13px]",
          )}
        >
          {arabicTitle || title}
        </p>
        <p
          className={cn(
            "mt-0.5 truncate font-medium text-white/75 tabular-nums",
            isSm ? "text-[9.5px]" : "text-[11px]",
          )}
        >
          {formatShortTime(durationSec)} · صوتي
        </p>
      </div>
    </div>
  );
}
