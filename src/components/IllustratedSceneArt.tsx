import React, { useId, useMemo } from "react";
import {
  type AiIllustrationId,
  type IllustratedMood,
  type IllustratedSubject,
} from "../lib/illustratedStories";
import { composeUniqueScenePlan } from "../lib/storySceneComposer";
import { cn } from "../lib/utils";
import { renderWatercolorEnvironment } from "./WatercolorEnvironments";
import { renderCompanionProp, renderWatercolorMotif } from "./WatercolorMotifs";

export interface IllustratedSceneArtProps {
  mood: IllustratedMood;
  subject: IllustratedSubject;
  accent?: IllustratedSubject;
  aiArtId?: AiIllustrationId;
  alt: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Unique story + scene identifiers so every single scene has a non-repeating bespoke illustration */
  storyId?: string;
  sceneKey?: string;
  sceneIndex?: number;
  sceneText?: string;
  sceneArabic?: string;
  storyTitle?: string;
  storyArabicTitle?: string;
  /** Optional storybook cover caption anchored cleanly into the bottom frame */
  coverLabel?: string;
  coverTitle?: string;
  coverSub?: string;
  activeHighlight?: boolean;
}

const STAGE_POSITIONS: Record<
  0 | 1 | 2 | 3,
  { mainX: number; mainY: number; mainScale: number; propX: number; propY: number; propScale: number }
> = {
  0: { mainX: 162, mainY: 186, mainScale: 1.06, propX: 306, propY: 222, propScale: 1.02 },
  1: { mainX: 238, mainY: 186, mainScale: 1.04, propX: 96, propY: 222, propScale: 1.0 },
  2: { mainX: 200, mainY: 178, mainScale: 1.1, propX: 314, propY: 228, propScale: 0.96 },
  3: { mainX: 184, mainY: 192, mainScale: 0.98, propX: 88, propY: 226, propScale: 1.04 },
};

export function IllustratedSceneArt({
  mood,
  subject,
  accent,
  aiArtId,
  alt,
  className,
  imgClassName,
  storyId,
  sceneKey,
  sceneIndex,
  sceneText,
  sceneArabic,
  storyTitle,
  storyArabicTitle,
  coverLabel,
  coverTitle,
  coverSub,
  activeHighlight = false,
}: IllustratedSceneArtProps) {
  const reactId = useId();
  const uid = `art-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const plan = useMemo(
    () =>
      composeUniqueScenePlan({
        storyId,
        sceneKey,
        sceneIndex,
        mood,
        subject,
        accent,
        aiArtId,
        sceneText,
        sceneArabic,
        storyTitle,
        storyArabicTitle,
      }),
    [
      storyId,
      sceneKey,
      sceneIndex,
      mood,
      subject,
      accent,
      aiArtId,
      sceneText,
      sceneArabic,
      storyTitle,
      storyArabicTitle,
    ],
  );

  const stage = STAGE_POSITIONS[plan.layoutMode];
  const isRainy = plan.mood === "rain" || plan.focalMotif === "rain" || plan.focalMotif === "umbrella" || plan.focalMotif === "rain_recorder";
  const isSnowy = plan.environment === "snowy_winter" || plan.focalMotif === "snowflake_jar";
  const showOverlay = Boolean(coverLabel || coverTitle || coverSub);

  return (
    <div
      data-art-sig={plan.signature}
      style={{ contentVisibility: "auto", containIntrinsicSize: "320px 240px" }}
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden bg-[#FAF4E8] dark:bg-muted/40",
        className,
      )}
    >
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={alt || storyArabicTitle || storyTitle}
        className={cn(
          "block size-full transition-transform duration-500",
          activeHighlight && "scale-[1.03]",
          imgClassName,
        )}
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={plan.palette.skyTop} />
            <stop offset="55%" stopColor={plan.palette.skyMid} />
            <stop offset="100%" stopColor={plan.palette.skyBot} />
          </linearGradient>
        </defs>

        {renderWatercolorEnvironment({
          uid,
          environment: plan.environment,
          palette: plan.palette,
          skySeed: plan.skySeed,
          foregroundTrim: plan.foregroundTrim,
          isRainy,
          isSnowy,
        })}

        {/* Companion secondary prop placed harmoniously opposite main focus */}
        <g transform={`translate(${stage.propX}, ${stage.propY}) scale(${stage.propScale})`}>
          {renderCompanionProp(plan.companionProp, plan.palette)}
        </g>

        {/* Primary story-specific watercolor & fine-ink focal motif */}
        <g transform={`translate(${stage.mainX}, ${stage.mainY}) scale(${stage.mainScale})`}>
          {renderWatercolorMotif(plan.focalMotif, plan.palette)}
        </g>

        {/* Ultra-lightweight warm paper wash (zero GPU-blocking SVG filters) */}
        <rect
          width="400"
          height="300"
          fill="#FAF4E8"
          opacity="0.06"
          pointerEvents="none"
        />
      </svg>

      {/* Subtle warm paper-edge inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10"
      />

      {/* Editorial cover vignette & integrated typography band */}
      {showOverlay && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/62 via-black/22 to-transparent"
          />
          {coverLabel && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/28 to-transparent"
            />
          )}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-2">
              {coverLabel && (
                <span className="rounded-lg bg-black/45 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm tabular-nums">
                  {coverLabel}
                </span>
              )}
            </div>

            {(coverTitle || coverSub) && (
              <div className="min-w-0 text-start">
                {coverTitle && (
                  <p
                    dir="auto"
                    className="line-clamp-1 text-sm font-bold leading-snug text-white drop-shadow-sm sm:text-base"
                  >
                    {coverTitle}
                  </p>
                )}
                {coverSub && (
                  <p
                    dir="auto"
                    className="mt-0.5 line-clamp-1 text-[11px] font-medium text-white/85 drop-shadow-xs tabular-nums"
                  >
                    {coverSub}
                  </p>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
