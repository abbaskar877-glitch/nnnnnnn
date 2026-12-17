import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Target,
  Unlock,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import goldenKeyArtwork from "../assets/images/nir_pass_golden_key_1797448837059.jpg";
import grandChestArtwork from "../assets/images/nir_pass_grand_chest_1797448840364.jpg";
import mysteryCrateArtwork from "../assets/images/nir_pass_mystery_crate_1797448835963.jpg";
import subwayHeroArtwork from "../assets/images/nir_pass_subway_hero_1797448839376.jpg";
import wardrobePackArtwork from "../assets/images/nir_pass_wardrobe_pack_1797448838892.jpg";
import { useLevelProgress } from "../lib/levelSystem";
import {
  BOOST_MULTIPLIER,
  type ChestLootOutcome,
  claimAllCompletedMissions,
  claimAllUnlockedNirPassTiers,
  claimDailyComboBonus,
  claimLegendVaultChest,
  claimNirPassMission,
  claimNirPassTier,
  DAILY_COMBO_BONUS_POINTS,
  DAILY_MISSION_POINTS,
  developerGrantPassPoints,
  developerResetPassProgress,
  NIR_PASS_SEASON_DAYS,
  NIR_PASS_TOTAL_TIERS,
  type NirPassMissionStatus,
  type NirPassReward,
  type NirPassTierStatus,
  POST_30_VAULT_STEP_POINTS,
  rerollDailyMission,
  useNirPass,
  WEEKLY_MISSION_POINTS,
  WEEKLY_WAVE_CADENCE_DAYS,
  WEEKLY_WAVE_DURATION_DAYS,
} from "../lib/nirPass";
import { prefetchRoute } from "../lib/routePrefetch";
import { MAX_KEYS, useStageKeys } from "../lib/stageKeys";
import { cn } from "../lib/utils";

type NirPassPageTab = "track" | "missions";

const MILESTONE_JUMPS = [1, 5, 10, 15, 20, 25, 30];

/* -------------------------------------------------------------------------- */
/* Bespoke Game Vector Artworks & Subway Emblems                              */
/* -------------------------------------------------------------------------- */

function SubwayRankCrestSvg({
  rankId,
  tier,
  total,
}: {
  rankId: string;
  tier: number;
  total: number;
}) {
  const isHigh = rankId === "elite" || rankId === "master" || rankId === "legend";
  const ringStart = isHigh ? "#FDE047" : "#5EEAD4";
  const ringEnd = isHigh ? "#D97706" : "#0EA5E9";

  return (
    <div className="relative grid size-[76px] shrink-0 place-items-center select-none">
      <svg viewBox="0 0 80 80" className="size-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)]" aria-hidden="true">
        <defs>
          <linearGradient id="crestRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={ringStart} />
            <stop offset="100%" stopColor={ringEnd} />
          </linearGradient>
          <linearGradient id="crestBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2A52" />
            <stop offset="100%" stopColor="#091024" />
          </linearGradient>
        </defs>
        <path
          d="M40 4 L70 16 V39 C70 57 57 70 40 76 C23 70 10 57 10 39 V16 Z"
          fill="url(#crestBody)"
          stroke="url(#crestRim)"
          strokeWidth="3.5"
        />
        <path
          d="M40 12 L62 21 V39 C62 52 52 62 40 67 C28 62 18 52 18 39 V21 Z"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        {/* Winged Subway Rail Emblem */}
        <path
          d="M22 30 H58 M26 35 H54 M33 22 L40 17 L47 22"
          stroke="url(#crestRim)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <div className="absolute inset-x-0 bottom-[17px] text-center leading-none">
        <span className="font-display text-[13px] font-black tracking-tight text-white tabular-nums drop-shadow">
          {tier}/{total}
        </span>
      </div>
    </div>
  );
}

function SubwayTrainMarkerSvg() {
  return (
    <svg
      viewBox="0 0 44 26"
      className="h-6 w-10 drop-shadow-[0_4px_10px_rgba(45,212,191,0.55)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="trainNose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="55%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="trainStripe" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      {/* Metro Car Silhouette */}
      <rect x="3" y="4" width="38" height="17" rx="6" fill="url(#trainNose)" stroke="#99F6E4" strokeWidth="1.6" />
      <rect x="7" y="7.5" width="10" height="5.5" rx="1.8" fill="#0B132B" stroke="#5EEAD4" strokeWidth="0.9" />
      <rect x="20" y="7.5" width="13" height="5.5" rx="1.8" fill="#0B132B" stroke="#5EEAD4" strokeWidth="0.9" />
      <rect x="5" y="15.5" width="34" height="2.6" rx="1.3" fill="url(#trainStripe)" />
      {/* Wheels */}
      <circle cx="12" cy="22.5" r="2.2" fill="#FBBF24" />
      <circle cx="32" cy="22.5" r="2.2" fill="#FBBF24" />
    </svg>
  );
}

function RewardArtwork({
  reward,
  isMilestone,
  isGrandFinale,
  size = "md",
}: {
  reward: NirPassReward;
  isMilestone?: boolean;
  isGrandFinale?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const gradId = useId();
  const frameClass =
    size === "lg"
      ? "size-16 rounded-[18px]"
      : size === "sm"
        ? "size-11 rounded-[13px]"
        : "size-[68px] rounded-[16px]";

  // 1. Bespoke Generated Game Art Assets for Signature Tiers
  if (isGrandFinale) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border-2 border-[#F5B82E] bg-[#141126] shadow-[0_6px_18px_rgba(245,184,46,0.38)]",
          frameClass,
        )}
      >
        <img
          src={grandChestArtwork}
          alt="صندوق التتويج الأسطوري"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.28) 100%)",
          }}
        />
      </div>
    );
  }

  if ((reward.goldenKeys ?? 0) > 0) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border-2 border-[#F5B82E]/90 bg-[#1B1726] shadow-[0_6px_16px_rgba(245,184,46,0.3)]",
          frameClass,
        )}
      >
        <img
          src={goldenKeyArtwork}
          alt="مفتاح ذهبي نادر"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (reward.kind === "mystery_chest") {
    const isHeroic = reward.mysteryTier === "heroic";
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border-2 bg-[#16122E]",
          isHeroic
            ? "border-[#F59E0B] shadow-[0_6px_16px_rgba(245,158,11,0.32)]"
            : "border-[#A855F7]/85 shadow-[0_6px_16px_rgba(168,85,247,0.28)]",
          frameClass,
        )}
      >
        <img
          src={isHeroic ? grandChestArtwork : mysteryCrateArtwork}
          alt="صندوق الحظ الموسمي"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (reward.cosmeticId) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border-2 border-[#2DD4BF]/85 bg-[#0D1E2E] shadow-[0_6px_16px_rgba(45,212,191,0.26)]",
          frameClass,
        )}
      >
        <img
          src={wardrobePackArtwork}
          alt={reward.cosmeticNameAr ?? "زينة نا وني"}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  // 2. Sculpted Multi-Stop Game Medallion SVGs for Keys, XP, Boosts, Rerolls, Combos
  if (reward.kind === "normal_keys") {
    return (
      <div
        className={cn(
          "grid shrink-0 place-items-center border border-[#2DD4BF]/45 bg-gradient-to-br from-[#0F2C38] to-[#081622] p-2 shadow-inner",
          frameClass,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="size-full drop-shadow-[0_3px_8px_rgba(45,212,191,0.45)]">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#99F6E4" />
              <stop offset="50%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="24" r="9.5" fill="none" stroke={`url(#${gradId})`} strokeWidth="4.2" />
          <circle cx="16" cy="24" r="3.5" fill="#99F6E4" />
          <path
            d="M25 24 H42 M35 24 V31 M40 24 V29"
            stroke={`url(#${gradId})`}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (reward.kind === "boost") {
    return (
      <div
        className={cn(
          "grid shrink-0 place-items-center border border-[#FB923C]/50 bg-gradient-to-br from-[#351B11] to-[#170D0A] p-2 shadow-inner",
          frameClass,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="size-full drop-shadow-[0_3px_8px_rgba(251,146,60,0.45)]">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path
            d="M35 8 C26 9 19 15 15 24 L24 33 C33 29 39 22 40 13 Z"
            fill={`url(#${gradId})`}
          />
          <circle cx="28" cy="20" r="3.2" fill="#0F172A" />
          <path d="M14 26 L8 31 L14 33 L17 40 L22 34 Z" fill="#FDE047" />
          <path d="M9 39 L15 33" stroke="#FB923C" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (reward.kind === "reroll") {
    return (
      <div
        className={cn(
          "grid shrink-0 place-items-center border border-[#38BDF8]/45 bg-gradient-to-br from-[#10263F] to-[#081224] p-2 shadow-inner",
          frameClass,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="size-full drop-shadow-[0_3px_8px_rgba(56,189,248,0.4)]">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect x="10" y="9" width="22" height="29" rx="4.5" fill="#172554" stroke={`url(#${gradId})`} strokeWidth="2.4" />
          <rect x="17" y="12" width="22" height="29" rx="4.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.4" />
          <path
            d="M24 23 A5.5 5.5 0 1 1 24 31 M24 20 V25 H29"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (reward.kind === "combo") {
    return (
      <div
        className={cn(
          "grid shrink-0 place-items-center border bg-gradient-to-br p-2 shadow-inner",
          isMilestone
            ? "border-[#F5B82E]/60 from-[#2E2210] to-[#131018]"
            : "border-[#818CF8]/45 from-[#1C1D3F] to-[#0D1024]",
          frameClass,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="size-full drop-shadow-[0_4px_10px_rgba(245,184,46,0.35)]">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect x="9" y="18" width="30" height="22" rx="4" fill="#1E293B" stroke={`url(#${gradId})`} strokeWidth="2.5" />
          <rect x="7" y="13" width="34" height="7" rx="2.5" fill={`url(#${gradId})`} />
          <rect x="21.5" y="13" width="5" height="27" fill="#FDE047" />
          <path d="M24 13 C20 8 15 9 16 13 Z M24 13 C28 8 33 9 32 13 Z" fill="#F59E0B" />
        </svg>
      </div>
    );
  }

  // Crystalline XP Medallion
  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center border bg-gradient-to-br p-2 shadow-inner",
        isMilestone
          ? "border-[#F5B82E]/55 from-[#2A2112] to-[#13111E]"
          : "border-[#818CF8]/40 from-[#181B3A] to-[#0B0F22]",
        frameClass,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="size-full drop-shadow-[0_3px_10px_rgba(129,140,248,0.45)]">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isMilestone ? "#FDE047" : "#C7D2FE"} />
            <stop offset="55%" stopColor={isMilestone ? "#F59E0B" : "#818CF8"} />
            <stop offset="100%" stopColor={isMilestone ? "#B45309" : "#4F46E5"} />
          </linearGradient>
        </defs>
        <polygon
          points="24,5 40,14 40,34 24,43 8,34 8,14"
          fill="#0F172A"
          stroke={`url(#${gradId})`}
          strokeWidth="2.2"
        />
        <path
          d="M27 11 L17 26 H24 L21 37 L32 22 H25 Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    </div>
  );
}

function getRewardKindLabel(reward: NirPassReward): string {
  if (reward.kind === "mystery_chest") {
    return reward.mysteryTier === "heroic" ? "صندوق أبطال غامض" : "صندوق حظ عشوائي";
  }
  if (reward.cosmeticId) return "زينة نا وني الحصرية";
  if (reward.boostCharges) return "تعزيز تكتيكي ×1.5";
  if (reward.rerollCharges) return "بطاقة تبديل مهمة";
  if ((reward.goldenKeys ?? 0) > 0) return "مفاتيح ذهبية نادرة";
  switch (reward.kind) {
    case "combo":
      return "حزمة مكافآت مزدوجة";
    case "normal_keys":
      return "مفاتيح عادية";
    default:
      return "نقاط خبرة";
  }
}

function formatClaimDateAr(ts?: number): string | null {
  if (!ts || !Number.isFinite(ts)) return null;
  try {
    return new Intl.DateTimeFormat("ar", {
      month: "short",
      day: "numeric",
    }).format(new Date(ts));
  } catch {
    return null;
  }
}

function MissionListRow({
  mission,
  boostArmed,
  onClaim,
  onReroll,
}: {
  mission: NirPassMissionStatus;
  boostArmed: boolean;
  onClaim: (mission: NirPassMissionStatus) => void;
  onReroll?: (slotIdx: number) => void;
}) {
  const effectivePoints = boostArmed
    ? Math.round(mission.points * BOOST_MULTIPLIER)
    : mission.points;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 px-4 py-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-5",
        mission.claimable && "bg-[#2DD4BF]/[0.07]",
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h4 className="text-[13.5px] font-bold leading-snug text-white">
            {mission.titleAr}
          </h4>
          <span
            dir="ltr"
            className={cn(
              "font-display text-[11.5px] font-extrabold tabular-nums",
              boostArmed && mission.claimable
                ? "text-[#F5B82E]"
                : mission.category === "weekly"
                  ? "text-[#F5B82E]"
                  : "text-[#2DD4BF]",
            )}
          >
            {boostArmed && mission.claimable
              ? `+${effectivePoints} نقطة (×1.5)`
              : `+${mission.points} نقطة`}
          </span>
        </div>

        <p className="mt-0.5 text-[11.5px] text-slate-300/80">
          {mission.descriptionAr}
        </p>

        {/* Railway Meter Gauge */}
        <div className="mt-2.5 flex items-center gap-2.5">
          <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-300",
                mission.claimed || mission.completed
                  ? "bg-gradient-to-r from-[#2DD4BF] to-[#5EEAD4]"
                  : mission.category === "weekly"
                    ? "bg-gradient-to-r from-[#D97706] to-[#FDE047]"
                    : "bg-[#2DD4BF]",
              )}
              style={{
                width: `${Math.max(mission.current > 0 ? 5 : 0, mission.progressPct)}%`,
              }}
            />
          </div>
          <span className="shrink-0 font-display text-[11px] font-bold tabular-nums text-slate-300">
            {mission.current} / {mission.target} {mission.unitAr}
          </span>
        </div>
      </div>

      {/* Action */}
      <div className="flex shrink-0 items-center gap-2 sm:ps-2">
        {mission.canReroll && typeof mission.slotIdx === "number" && onReroll && (
          <button
            type="button"
            onClick={() => onReroll(mission.slotIdx!)}
            title="استخدام بطاقة تبديل مهمة"
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 text-[11.5px] font-bold text-slate-200 transition hover:bg-white/10 active:scale-95 whitespace-nowrap"
          >
            <RefreshCw className="size-3.5" />
            <span>تبديل</span>
          </button>
        )}

        {mission.claimable ? (
          <button
            type="button"
            onClick={() => onClaim(mission)}
            className={cn(
              "inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-extrabold shadow-md transition hover:brightness-110 active:scale-95 whitespace-nowrap sm:flex-none",
              boostArmed
                ? "bg-gradient-to-r from-[#F59E0B] to-[#FDE047] text-[#111827]"
                : "bg-gradient-to-r from-[#14B8A6] to-[#2DD4BF] text-[#042F2E]",
            )}
          >
            <span>استلام +{effectivePoints}</span>
          </button>
        ) : mission.claimed ? (
          <span className="inline-flex min-h-[36px] items-center gap-1 text-xs font-bold text-[#2DD4BF] whitespace-nowrap">
            <Check className="size-4" strokeWidth={2.5} />
            <span>تم الاستلام</span>
          </span>
        ) : mission.expired ? (
          <span className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-slate-400 whitespace-nowrap">
            <Clock className="size-3.5" />
            <span>منتهية</span>
          </span>
        ) : (
          <Link
            to={mission.href}
            onMouseEnter={() => prefetchRoute(mission.href)}
            className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 text-xs font-bold text-white transition hover:bg-white/15 whitespace-nowrap sm:flex-none"
          >
            <span>ابدأ</span>
            <ArrowLeft className="size-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Page                                                                  */
/* -------------------------------------------------------------------------- */

export function NirPassPage() {
  const pass = useNirPass();
  const levelProgress = useLevelProgress();
  const keysState = useStageKeys();

  const [activeTab, setActiveTab] = useState<NirPassPageTab>("track");
  const [showExpiredWaves, setShowExpiredWaves] = useState(false);
  const [justClaimedTier, setJustClaimedTier] = useState<number | null>(null);
  const [boostArmed, setBoostArmed] = useState(false);
  const [openedChest, setOpenedChest] = useState<ChestLootOutcome | null>(null);

  const firstClaimableTier = useMemo(
    () => pass.tiers.find((t) => t.claimable) ?? null,
    [pass.tiers],
  );
  const defaultFocusTier =
    firstClaimableTier?.tier ?? pass.nextTier?.tier ?? NIR_PASS_TOTAL_TIERS;

  const [selectedTierNum, setSelectedTierNum] = useState<number>(defaultFocusTier);

  const railRef = useRef<HTMLDivElement | null>(null);
  const stationRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const didInitialScrollRef = useRef(false);

  const selectedTier = useMemo(
    () =>
      pass.tiers.find((t) => t.tier === selectedTierNum) ??
      pass.tiers[pass.tiers.length - 1],
    [pass.tiers, selectedTierNum],
  );

  useEffect(() => {
    if (pass.boostCharges <= 0 && boostArmed) {
      setBoostArmed(false);
    }
  }, [pass.boostCharges, boostArmed]);

  useEffect(() => {
    if (activeTab !== "track" || didInitialScrollRef.current) return;
    didInitialScrollRef.current = true;
    const raf = window.requestAnimationFrame(() => {
      stationRefs.current[defaultFocusTier]?.scrollIntoView({
        behavior: "auto",
        inline: "center",
        block: "nearest",
      });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeTab, defaultFocusTier]);

  const jumpToStation = (tierNum: number) => {
    setSelectedTierNum(tierNum);
    setActiveTab("track");
    window.requestAnimationFrame(() => {
      stationRefs.current[tierNum]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    });
  };

  const scrollRailBy = (direction: "prev" | "next") => {
    const el = railRef.current;
    if (!el) return;
    const isRtl = window.getComputedStyle(el).direction === "rtl";
    const step = 320;
    const delta =
      direction === "next" ? (isRtl ? -step : step) : isRtl ? step : -step;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleClaimTier = (tier: NirPassTierStatus) => {
    const res = claimNirPassTier(tier.tier, { isAdmin: pass.isDeveloperUnlocked });
    if (!res.ok) {
      toast.error(res.messageAr);
      return;
    }
    setJustClaimedTier(tier.tier);
    window.setTimeout(() => {
      setJustClaimedTier((curr) => (curr === tier.tier ? null : curr));
    }, 1800);

    if (res.chestLoot) {
      setOpenedChest(res.chestLoot);
    }
    toast.success(res.messageAr);
  };

  const handleClaimAllTiers = () => {
    const res = claimAllUnlockedNirPassTiers({ isAdmin: pass.isDeveloperUnlocked });
    if (res.claimedTiers.length === 0) {
      if (res.skippedKeysFullCount > 0) {
        toast.error(
          `رصيد المفاتيح العادية ممتلئ (${keysState.keys}/${MAX_KEYS}) — افتح مرحلة أولاً حتى لا تضيع مفاتيح الجائزة.`,
        );
      } else {
        toast.info("لا توجد جوائز جاهزة للاستلام حالياً.");
      }
      return;
    }

    const parts: string[] = [];
    if (res.xpGranted > 0) parts.push(`+${res.xpGranted.toLocaleString("en-US")} XP`);
    if (res.normalKeysGranted > 0) parts.push(`+${res.normalKeysGranted} مفتاح`);
    if (res.goldenKeysGranted > 0) parts.push(`+${res.goldenKeysGranted} ذهبي`);
    if (res.cosmeticsUnlocked.length > 0) {
      parts.push(`${res.cosmeticsUnlocked.length} زينة`);
    }
    if (res.boostsGranted > 0) parts.push(`+${res.boostsGranted} تعزيز`);
    if (res.rerollsGranted > 0) parts.push(`+${res.rerollsGranted} تبديل`);
    if (res.chestsOpened > 0) parts.push(`${res.chestsOpened} صندوق حظ`);

    toast.success(`تم استلام ${res.claimedTiers.length} محطة (${parts.join(" · ")})`);
    if (res.skippedKeysFullCount > 0) {
      toast.info(
        `تبقّت ${res.skippedKeysFullCount} جائزة مفاتيح بانتظار توفر مساحة في رصيدك (الحد ${MAX_KEYS}).`,
      );
    }
  };

  const handleDevGrantPoints = () => {
    developerGrantPassPoints(600);
    toast.success("تمت إضافة +600 نقطة نير باس مع شحن بطاقات التعزيز والتبديل.");
  };

  const handleDevResetProgress = () => {
    developerResetPassProgress();
    setSelectedTierNum(1);
    toast.info("تم تصفير مسار نير باس للمعاينة من الصفر.");
  };

  const handleClaimMission = (mission: NirPassMissionStatus) => {
    const shouldBoost = boostArmed && pass.boostCharges > 0;
    const res = claimNirPassMission(mission.key, { useBoost: shouldBoost });
    if (!res.ok) {
      toast.error(res.messageAr);
      return;
    }
    if (res.boostUsed) {
      setBoostArmed(false);
    }
    toast.success(res.messageAr);
  };

  const handleClaimDailyCombo = () => {
    const res = claimDailyComboBonus();
    if (!res.ok) {
      toast.error(res.messageAr);
      return;
    }
    toast.success(res.messageAr);
  };

  const handleClaimAllMissions = () => {
    const res = claimAllCompletedMissions();
    if (res.claimedCount === 0) {
      toast.info("أكمل مهمة واحدة على الأقل لاستلام نقاطها.");
      return;
    }
    toast.success(
      `تم استلام ${res.claimedCount} مكافأة (+${res.pointsGranted.toLocaleString("en-US")} نقطة نير باس)`,
    );
  };

  const handleRerollMission = (slotIdx: number) => {
    const res = rerollDailyMission(slotIdx);
    if (!res.ok) {
      toast.error(res.messageAr);
      return;
    }
    toast.success(res.messageAr);
  };

  const handleClaimLegendVault = () => {
    const res = claimLegendVaultChest();
    if (!res.ok) {
      toast.error(res.messageAr);
      return;
    }
    if (res.loot) {
      setOpenedChest(res.loot);
    }
    toast.success(res.messageAr);
  };

  const dailyDoneCount = pass.dailyCombo.completedCount;
  const activeWaves = useMemo(
    () => pass.weeklyWaves.filter((w) => w.status === "active"),
    [pass.weeklyWaves],
  );
  const upcomingWaves = useMemo(
    () => pass.weeklyWaves.filter((w) => w.status === "upcoming"),
    [pass.weeklyWaves],
  );
  const expiredWaves = useMemo(
    () => pass.weeklyWaves.filter((w) => w.status === "expired"),
    [pass.weeklyWaves],
  );

  const selectedNormalKeys = selectedTier.reward.normalKeys ?? 0;
  const selectedNeedsKeyRoom =
    !pass.isDeveloperUnlocked &&
    selectedTier.claimable &&
    selectedNormalKeys > 0 &&
    keysState.keys + selectedNormalKeys > MAX_KEYS;

  const getSegmentFillPct = (leftTier: NirPassTierStatus, rightTier: NirPassTierStatus) => {
    if (pass.isDeveloperUnlocked || pass.passPoints >= rightTier.requiredPoints) return 100;
    if (pass.passPoints <= leftTier.requiredPoints) return 0;
    const span = Math.max(1, rightTier.requiredPoints - leftTier.requiredPoints);
    return Math.round(((pass.passPoints - leftTier.requiredPoints) / span) * 100);
  };

  // Active train location along the track
  const trainStationTier = pass.isDeveloperUnlocked
    ? 30
    : pass.nextTier?.tier ?? NIR_PASS_TOTAL_TIERS;

  return (
    <div
      className="min-h-screen pb-24 pt-3 text-slate-100"
      style={{
        background:
          "radial-gradient(circle at 18% 0%, rgba(45, 212, 191, 0.14), transparent 42%), radial-gradient(circle at 86% 8%, rgba(245, 184, 46, 0.14), transparent 38%), linear-gradient(180deg, #070C1B 0%, #0A1126 55%, #070B18 100%)",
      }}
    >
      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top Subway Header Bar */}
        <header className="mb-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              aria-label="العودة إلى الرئيسية"
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-[#111A36] text-white transition hover:border-[#2DD4BF]/50 hover:bg-[#17244A] active:scale-95"
            >
              <ArrowRight className="size-4.5" />
            </Link>
            <div className="min-w-0">
              <h1 className="truncate font-display text-[19px] font-black tracking-tight text-white sm:text-[22px]">
                نير باس · مطاردة السكك
              </h1>
              <p className="truncate text-[11.5px] font-medium text-slate-300/80 tabular-nums">
                {pass.seasonEnded
                  ? `الموسم الأول · انتهت مدة الـ ${NIR_PASS_SEASON_DAYS} يوماً`
                  : `الموسم الأول · اليوم ${pass.seasonDayNumber} من ${NIR_PASS_SEASON_DAYS} · متبقي ${pass.daysRemaining} يوم`}
              </p>
            </div>
          </div>

          {/* Account Level + Key Counters */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/profile#level-system"
              onMouseEnter={() => prefetchRoute("/profile")}
              title={`مستوى الحساب ${levelProgress.level}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-[#111A36] px-3 text-xs font-extrabold text-white transition hover:border-[#2DD4BF]/50 tabular-nums whitespace-nowrap"
            >
              <span className="text-[#2DD4BF]">Lv</span>
              <span>{levelProgress.level}</span>
            </Link>

            <div
              className="inline-flex h-9 items-center gap-2.5 rounded-xl border border-white/15 bg-[#111A36] px-3 text-xs font-extrabold tabular-nums whitespace-nowrap"
              title="رصيد المفاتيح"
            >
              <span className="inline-flex items-center gap-1 text-[#2DD4BF]">
                <span>مفاتيح</span>
                <span className="text-white">
                  {keysState.keys}/{MAX_KEYS}
                </span>
              </span>
              <span className="h-3.5 w-[1px] bg-white/15" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 text-[#F5B82E]">
                <span>ذهبي</span>
                <span>{keysState.goldenKeys}</span>
              </span>
            </div>
          </div>
        </header>

        {/* Developer Admin Quick Unlock Control Strip (Only Visible to Verified Admin/Developer) */}
        {pass.isDeveloperUnlocked && (
          <section
            aria-label="أدوات المطور لفتح كل الجوائز"
            className="mb-4 flex flex-col gap-3 rounded-[20px] border border-[#F5B82E]/50 bg-[#1B1726]/95 px-4 py-3.5 shadow-[0_8px_28px_rgba(245,184,46,0.14)] sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-[#F5B82E]/45 bg-[#F5B82E]/15 text-[#FDE047]">
                <Unlock className="size-4.5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-black text-[#FDE047]">
                  وضع المطور مُفعّل · كل المحطات والزينة الـ 30 مفتوحة للمعاينة
                </p>
                <p className="truncate text-[11px] text-slate-300/80">
                  يمكنك استلام أي محطة فوراً أو تجميع الـ 30 محطة بضغطة واحدة بدون قيود نقاط أو امتلاء مفاتيح
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {pass.claimableCount > 0 && (
                <button
                  type="button"
                  onClick={handleClaimAllTiers}
                  className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FDE047] px-3.5 text-[11.5px] font-black text-[#111827] shadow-sm transition hover:brightness-105 active:scale-95 whitespace-nowrap"
                >
                  <Sparkles className="size-3.5" />
                  <span>استلام كل الـ {pass.claimableCount} جائزة الآن</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleDevGrantPoints}
                className="inline-flex min-h-[36px] items-center justify-center rounded-xl border border-[#2DD4BF]/40 bg-[#2DD4BF]/15 px-3 text-[11.5px] font-extrabold text-[#5EEAD4] transition hover:bg-[#2DD4BF]/25 active:scale-95 whitespace-nowrap"
              >
                +600 نقطة تجربة
              </button>

              <button
                type="button"
                onClick={handleDevResetProgress}
                className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 text-[11.5px] font-bold text-slate-200 transition hover:bg-white/10 active:scale-95 whitespace-nowrap"
              >
                <RotateCcw className="size-3.5" />
                <span>تصفير التجربة</span>
              </button>
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* ILLUSTRATED SUBWAY SEASON HUNT HERO BANNER                        */}
        {/* ================================================================= */}
        <section
          aria-label="ملخص موسم نير باس"
          className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[#0C1530] shadow-[0_22px_50px_rgba(0,0,0,0.5)] animate-rise"
        >
          {/* Illustrated Backdrop + Contrast Scrim */}
          <img
            src={subwayHeroArtwork}
            alt="خلفية نفق القطار لموسم نير باس"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(8,13,30,0.94) 0%, rgba(10,17,39,0.86) 52%, rgba(8,14,32,0.58) 100%)",
            }}
          />

          {/* Subtle Diagonal Subway Caution Trim on Top Edge */}
          <div
            className="relative h-1.5 w-full"
            style={{
              background:
                "repeating-linear-gradient(-45deg, #F5B82E 0 14px, #111827 14px 28px)",
            }}
          />

          <div className="relative p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <SubwayRankCrestSvg
                  rankId={pass.seasonRank.id}
                  tier={pass.currentTier}
                  total={pass.totalTiers}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] font-bold text-slate-300 tabular-nums">
                    <span className="text-[#FDE047]">الرتبة: {pass.seasonRank.titleAr}</span>
                    {pass.seasonRank.nextRankTitleAr && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          متبقي {pass.seasonRank.pointsToNextRank.toLocaleString("en-US")} لـ «
                          {pass.seasonRank.nextRankTitleAr}»
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="mt-0.5 font-display text-[24px] font-black leading-tight text-white tabular-nums sm:text-[28px]">
                    {pass.passPoints.toLocaleString("en-US")}{" "}
                    <span className="text-[14px] font-bold text-slate-300">
                      نقطة مسار
                    </span>
                  </h2>

                  <p className="mt-1 text-xs font-medium text-slate-200/85 tabular-nums">
                    {pass.isDeveloperUnlocked
                      ? `وضع المطور: جميع الـ ${pass.totalTiers} محطة مفتوحة للاستلام والتجربة`
                      : pass.nextTier
                        ? `المحطة القادمة ${pass.nextTier.tier} بعد ${pass.nextTier.pointsRemaining.toLocaleString("en-US")} نقطة (${pass.nextTier.reward.shortLabelAr})`
                        : pass.legendVault.availableCount > 0
                          ? `تجاوزت الـ 30 محطة! لديك ${pass.legendVault.availableCount} صندوق أساطير جاهز للفتح`
                          : `وصلت للقمة · متبقي ${pass.legendVault.pointsUntilNextVault} نقطة لصندوق الأساطير التالي`}
                  </p>
                </div>
              </div>

              {/* Single Dominant Action */}
              <div className="shrink-0">
                {pass.claimableCount > 0 ? (
                  <button
                    type="button"
                    onClick={handleClaimAllTiers}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#FDE047] px-5 text-[13.5px] font-black text-[#111827] shadow-[0_8px_22px_rgba(245,184,46,0.35)] transition hover:brightness-105 active:scale-[0.985] whitespace-nowrap sm:w-auto"
                  >
                    <span>استلام الجوائز ({pass.claimableCount})</span>
                  </button>
                ) : pass.legendVault.availableCount > 0 ? (
                  <button
                    type="button"
                    onClick={handleClaimLegendVault}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#FDE047] px-5 text-[13.5px] font-black text-[#111827] shadow-[0_8px_22px_rgba(245,184,46,0.35)] transition hover:brightness-105 active:scale-[0.985] whitespace-nowrap sm:w-auto"
                  >
                    <span>فتح صندوق الأساطير ({pass.legendVault.availableCount})</span>
                  </button>
                ) : pass.claimableMissionsCount > 0 ? (
                  <button
                    type="button"
                    onClick={handleClaimAllMissions}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#14B8A6] to-[#2DD4BF] px-5 text-[13.5px] font-black text-[#042F2E] shadow-[0_8px_22px_rgba(45,212,191,0.3)] transition hover:brightness-105 active:scale-[0.985] whitespace-nowrap sm:w-auto"
                  >
                    <Target className="size-4" />
                    <span>استلام المهام (+{pass.claimableMissionsPoints})</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab("missions")}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#14B8A6] to-[#2DD4BF] px-5 text-[13.5px] font-black text-[#042F2E] shadow-[0_8px_22px_rgba(45,212,191,0.3)] transition hover:brightness-105 active:scale-[0.985] whitespace-nowrap sm:w-auto"
                  >
                    <Target className="size-4" />
                    <span>مهام المسار والتحديات</span>
                  </button>
                )}
              </div>
            </div>

            {/* Locomotive Rail Gauge */}
            <div className="mt-5">
              <div className="mb-1.5 flex items-center justify-between gap-2 text-[11.5px] tabular-nums">
                <span className="font-semibold text-slate-300">
                  {pass.nextTier && !pass.isDeveloperUnlocked
                    ? `التقدّم إلى المحطة ${pass.nextTier.tier} · سقف الموسم ${pass.maxPassPoints.toLocaleString("en-US")} نقطة`
                    : pass.isDeveloperUnlocked
                      ? `المسار الكامل 30/30 مفتوح للمطور (${pass.claimedCount}/${pass.totalTiers} مستلمة)`
                      : `صندوق الأساطير الإضافي (+${POST_30_VAULT_STEP_POINTS} نقطة)`}
                </span>
                <span className="font-display font-black text-[#FDE047]">
                  {pass.isDeveloperUnlocked
                    ? "100%"
                    : pass.nextTier
                      ? `${pass.overallProgressPct}%`
                      : `${pass.legendVault.progressPct}%`}
                </span>
              </div>
              <div className="h-[8px] w-full overflow-hidden rounded-full border border-white/10 bg-[#050914]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(
                      pass.passPoints > 0 || pass.isDeveloperUnlocked ? 4 : 0,
                      pass.isDeveloperUnlocked
                        ? 100
                        : pass.nextTier
                          ? pass.overallProgressPct
                          : pass.legendVault.progressPct,
                    )}%`,
                    background: "linear-gradient(90deg, #14B8A6 0%, #2DD4BF 45%, #F5B82E 100%)",
                  }}
                />
              </div>
            </div>

            {/* Unboxed Key & Scarcity Summary */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-white/12 pt-3 text-[11.5px] text-slate-300/85 tabular-nums">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>
                  المستلمة:{" "}
                  <strong className="font-extrabold text-white">
                    {pass.claimedCount}/{pass.totalTiers}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  تعزيز ×1.5:{" "}
                  <strong className="font-extrabold text-[#FB923C]">{pass.boostCharges}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  تبديل مهمة:{" "}
                  <strong className="font-extrabold text-[#38BDF8]">{pass.rerollCharges}</strong>
                </span>
              </div>
              <span className="text-[#FDE047]/95">
                ٣ مفاتيح ذهبية نادرة فقط بالموسم · ختام 30: +2,500 XP ومفتاحين ذهبيين
              </span>
            </div>
          </div>
        </section>

        {/* Segmented Switch + Milestone Quick Jump */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="أقسام نير باس"
            className="grid w-full grid-cols-2 gap-1 rounded-[16px] border border-white/12 bg-[#0D152E] p-1 sm:w-auto sm:min-w-[360px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "track"}
              onClick={() => setActiveTab("track")}
              className={cn(
                "min-h-[42px] rounded-[12px] px-4 text-[12.5px] transition-all duration-150 whitespace-nowrap",
                activeTab === "track"
                  ? "bg-gradient-to-r from-[#14B8A6] to-[#2DD4BF] font-black text-[#042F2E] shadow-sm"
                  : "font-semibold text-slate-300 hover:text-white",
              )}
            >
              سكة الجوائز ({pass.totalTiers})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "missions"}
              onClick={() => setActiveTab("missions")}
              className={cn(
                "min-h-[42px] rounded-[12px] px-4 text-[12.5px] transition-all duration-150 whitespace-nowrap",
                activeTab === "missions"
                  ? "bg-gradient-to-r from-[#F59E0B] to-[#FDE047] font-black text-[#111827] shadow-sm"
                  : "font-semibold text-slate-300 hover:text-white",
              )}
            >
              {pass.claimableMissionsCount > 0
                ? `المهام (${pass.claimableMissionsCount} جاهزة)`
                : "المهام والتحديات"}
            </button>
          </div>

          {activeTab === "track" && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => jumpToStation(defaultFocusTier)}
                className="rounded-xl border border-[#2DD4BF]/40 bg-[#2DD4BF]/12 px-3 py-1.5 text-[11.5px] font-extrabold text-[#5EEAD4] transition hover:bg-[#2DD4BF]/20 whitespace-nowrap"
              >
                المحطة {defaultFocusTier}
              </button>
              <div className="hidden items-center gap-1 sm:flex">
                {MILESTONE_JUMPS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => jumpToStation(m)}
                    className={cn(
                      "min-w-[30px] rounded-lg px-2 py-1 font-display text-[11px] font-extrabold tabular-nums transition whitespace-nowrap",
                      selectedTierNum === m
                        ? "bg-[#F5B82E] text-[#111827]"
                        : "border border-white/10 bg-[#101836] text-slate-300 hover:text-white",
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* TAB 1: SUBWAY SURFERS RAILWAY TRACK + INSPECTOR + DAILY MISSIONS  */}
        {/* ================================================================= */}
        {activeTab === "track" ? (
          <div className="mt-4 space-y-4">
            {/* AUTHENTIC SUBWAY TUNNEL TRACK STAGE */}
            <section
              aria-label="سكة محطات نير باس"
              className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[#091024] pt-4 shadow-[0_20px_48px_rgba(0,0,0,0.45)] sm:pt-5"
            >
              {/* Tunnel Overhead Signal Header */}
              <div className="mb-3 flex items-center justify-between gap-2 px-4 sm:px-6">
                <div className="min-w-0">
                  <h2 className="truncate font-display text-[15.5px] font-black text-white">
                    سكة مطاردة الموسم · ٣٠ محطة + خزنة الأساطير
                  </h2>
                  <p className="truncate text-[11.5px] text-slate-300/75">
                    جوائز XP، مفاتيح، أزياء نا وني، صناديق حظ، وبطاقات تعزيز
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollRailBy("prev")}
                    aria-label="المحطات السابقة"
                    className="grid size-9 place-items-center rounded-xl border border-white/15 bg-[#121D3D] text-white transition hover:border-[#2DD4BF]/50 active:scale-95"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRailBy("next")}
                    aria-label="المحطات التالية"
                    className="grid size-9 place-items-center rounded-xl border border-white/15 bg-[#121D3D] text-white transition hover:border-[#2DD4BF]/50 active:scale-95"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                </div>
              </div>

              {/* Horizontal Subway Railway Scroll Canvas */}
              <div
                ref={railRef}
                className="no-scrollbar flex snap-x snap-mandatory items-stretch overflow-x-auto px-4 pb-5 pt-2 sm:px-6"
              >
                {pass.tiers.map((tier, idx) => {
                  const isSelected = selectedTierNum === tier.tier;
                  const isTrainHere = trainStationTier === tier.tier;
                  const isJustClaimed = justClaimedTier === tier.tier;
                  const normalKeysNeeded = tier.reward.normalKeys ?? 0;
                  const keyRoomBlocked =
                    !pass.isDeveloperUnlocked &&
                    tier.claimable &&
                    normalKeysNeeded > 0 &&
                    keysState.keys + normalKeysNeeded > MAX_KEYS;

                  const prevTier = idx > 0 ? pass.tiers[idx - 1] : null;
                  const nextTierOnTrack =
                    idx < pass.tiers.length - 1 ? pass.tiers[idx + 1] : null;

                  const entryFillPct = prevTier
                    ? getSegmentFillPct(prevTier, tier)
                    : pass.isDeveloperUnlocked || pass.passPoints >= tier.requiredPoints
                      ? 100
                      : Math.round((pass.passPoints / Math.max(1, tier.requiredPoints)) * 100);

                  const exitFillPct = nextTierOnTrack
                    ? getSegmentFillPct(tier, nextTierOnTrack)
                    : pass.isDeveloperUnlocked || pass.legendVault.maxTierReached
                      ? 100
                      : 0;

                  const hasRareGolden = (tier.reward.goldenKeys ?? 0) > 0;

                  return (
                    <div
                      key={tier.tier}
                      ref={(el) => {
                        stationRefs.current[tier.tier] = el;
                      }}
                      className="flex w-[152px] shrink-0 snap-center flex-col items-center sm:w-[164px]"
                    >
                      {/* 1. Sculpted Station Reward Pedestal Card */}
                      <div
                        onClick={() => setSelectedTierNum(tier.tier)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedTierNum(tier.tier);
                          }
                        }}
                        className={cn(
                          "relative mx-1.5 flex min-h-[192px] w-[140px] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[22px] border p-3 text-center transition-all duration-150 sm:w-[150px]",
                          tier.isGrandFinale
                            ? "border-[#F5B82E] bg-gradient-to-b from-[#2E2110] via-[#17122B] to-[#0C1022] shadow-[0_10px_28px_rgba(245,184,46,0.24)]"
                            : hasRareGolden || tier.isMilestone
                              ? "border-[#F5B82E]/55 bg-gradient-to-b from-[#231D28] to-[#0E152E]"
                              : tier.reward.kind === "mystery_chest"
                                ? "border-[#A855F7]/50 bg-gradient-to-b from-[#21153A] to-[#0E142D]"
                                : tier.reward.cosmeticId
                                  ? "border-[#2DD4BF]/45 bg-gradient-to-b from-[#0E2836] to-[#0C142B]"
                                  : "border-white/15 bg-gradient-to-b from-[#131E40] to-[#0C132A]",
                          tier.claimable &&
                            "border-[#2DD4BF] shadow-[0_0_22px_rgba(45,212,191,0.22)]",
                          isSelected &&
                            "ring-2 ring-[#F5B82E] ring-offset-2 ring-offset-[#091024]",
                          isJustClaimed && "scale-[1.03]",
                        )}
                      >
                        {/* Top Subway Station Ribbon */}
                        <span
                          className={cn(
                            "text-[10.5px] font-black tracking-wide whitespace-nowrap",
                            tier.isGrandFinale || hasRareGolden
                              ? "text-[#FDE047]"
                              : tier.claimable
                                ? "text-[#5EEAD4]"
                                : tier.isMilestone
                                  ? "text-[#F5B82E]"
                                  : "text-slate-300/80",
                          )}
                        >
                          {tier.isGrandFinale
                            ? "التتويج الأسطوري"
                            : hasRareGolden
                              ? "مفتاح ذهبي نادر"
                              : tier.isMilestone
                                ? `محطة ${tier.tier} الكبرى`
                                : `محطة ${tier.tier}`}
                        </span>

                        <div className="my-2">
                          <RewardArtwork
                            reward={tier.reward}
                            isMilestone={tier.isMilestone}
                            isGrandFinale={tier.isGrandFinale}
                            size="md"
                          />
                        </div>

                        <p
                          dir="auto"
                          className="line-clamp-2 min-h-[30px] font-display text-[11.5px] font-extrabold leading-tight text-white tabular-nums"
                        >
                          {tier.reward.shortLabelAr}
                        </p>

                        <div className="mt-2 w-full">
                          {tier.claimable ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleClaimTier(tier);
                              }}
                              className={cn(
                                "inline-flex h-8 w-full items-center justify-center rounded-xl px-2 text-[11.5px] font-black transition active:scale-95 whitespace-nowrap",
                                keyRoomBlocked
                                  ? "border border-white/20 bg-white/10 text-white"
                                  : tier.isGrandFinale || hasRareGolden
                                    ? "bg-gradient-to-r from-[#F59E0B] to-[#FDE047] text-[#111827] shadow-sm"
                                    : "bg-gradient-to-r from-[#14B8A6] to-[#2DD4BF] text-[#042F2E] shadow-sm",
                              )}
                            >
                              {keyRoomBlocked
                                ? "افتح مرحلة"
                                : tier.reward.kind === "mystery_chest"
                                  ? "افتح الصندوق"
                                  : "استلام"}
                            </button>
                          ) : tier.claimed ? (
                            <div className="inline-flex h-8 w-full items-center justify-center gap-1 rounded-xl border border-[#2DD4BF]/30 bg-[#2DD4BF]/15 text-[11px] font-extrabold text-[#5EEAD4] whitespace-nowrap">
                              <Check className="size-3.5" strokeWidth={2.7} />
                              <span>مستلمة</span>
                            </div>
                          ) : (
                            <div className="inline-flex h-8 w-full items-center justify-center gap-1 text-[11px] font-bold text-slate-400 tabular-nums whitespace-nowrap">
                              <Lock className="size-3 opacity-80" />
                              <span>{tier.requiredPoints.toLocaleString("en-US")} ن</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 2. AUTHENTIC SUBWAY DOUBLE-RAIL & SLEEPERS BED */}
                      <div className="relative my-3.5 flex h-14 w-full items-center justify-center">
                        {/* Train Marker perched directly above the active station */}
                        {isTrainHere && (
                          <div className="pointer-events-none absolute -top-4 z-20">
                            <SubwayTrainMarkerSvg />
                          </div>
                        )}

                        {/* Continuous Steel Double Rails + Sleepers */}
                        <div className="relative flex h-8 w-full items-center" aria-hidden="true">
                          {/* Wooden / Composite Railway Sleepers Pattern */}
                          <div
                            className="absolute inset-x-0 top-1.5 bottom-1.5 opacity-70"
                            style={{
                              backgroundImage:
                                "repeating-linear-gradient(90deg, rgba(148,163,184,0.34) 0 4px, transparent 4px 14px)",
                            }}
                          />

                          {/* Left Half Rails (Entry) */}
                          <div className="relative flex h-4 flex-1 flex-col justify-between">
                            <div className="h-[3px] w-full bg-slate-600/75">
                              <div
                                className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#F5B82E] transition-all duration-300"
                                style={{ width: `${entryFillPct}%` }}
                              />
                            </div>
                            <div className="h-[3px] w-full bg-slate-600/75">
                              <div
                                className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#F5B82E] transition-all duration-300"
                                style={{ width: `${entryFillPct}%` }}
                              />
                            </div>
                          </div>

                          {/* Gap under Station Medallion */}
                          <div className="w-10 shrink-0" />

                          {/* Right Half Rails (Exit) */}
                          <div className="relative flex h-4 flex-1 flex-col justify-between">
                            <div className="h-[3px] w-full bg-slate-600/75">
                              <div
                                className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#F5B82E] transition-all duration-300"
                                style={{ width: `${exitFillPct}%` }}
                              />
                            </div>
                            <div className="h-[3px] w-full bg-slate-600/75">
                              <div
                                className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#F5B82E] transition-all duration-300"
                                style={{ width: `${exitFillPct}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Sculpted Station Number Token */}
                        <button
                          type="button"
                          onClick={() => setSelectedTierNum(tier.tier)}
                          aria-label={`محطة ${tier.tier}: ${tier.titleAr}`}
                          className={cn(
                            "absolute z-10 grid size-11 place-items-center rounded-full border-2 font-display text-[13px] font-black tabular-nums transition active:scale-95",
                            tier.claimed
                              ? "border-[#99F6E4] bg-gradient-to-b from-[#2DD4BF] to-[#0F766E] text-[#042F2E] shadow-[0_4px_12px_rgba(45,212,191,0.45)]"
                              : tier.claimable
                                ? "border-[#FEF08A] bg-gradient-to-b from-[#FDE047] to-[#D97706] text-[#111827] ring-4 ring-[#F5B82E]/30 shadow-[0_4px_14px_rgba(245,184,46,0.45)]"
                                : tier.unlocked
                                  ? "border-[#5EEAD4] bg-[#134E4A] text-white"
                                  : isTrainHere
                                    ? "border-[#2DD4BF] bg-[#0F1B3D] text-[#5EEAD4] ring-4 ring-[#2DD4BF]/20"
                                    : "border-slate-600 bg-[#0D142C] text-slate-400",
                          )}
                        >
                          {tier.claimed ? (
                            <Check className="size-4.5" strokeWidth={3} />
                          ) : (
                            String(tier.tier).padStart(2, "0")
                          )}
                        </button>
                      </div>

                      {/* 3. Station Nameplate */}
                      <div className="px-1.5 text-center">
                        <p
                          className={cn(
                            "line-clamp-1 text-[11.5px] font-extrabold",
                            tier.unlocked ? "text-white" : "text-slate-400",
                          )}
                        >
                          {tier.titleAr}
                        </p>
                        <p className="mt-0.5 font-display text-[10.5px] font-bold tabular-nums text-slate-400">
                          {tier.requiredPoints.toLocaleString("en-US")} نقطة
                        </p>
                      </div>
                    </div>
                  );
                })}

                {/* 30+ ENDLESS LEGEND VAULT STATION */}
                <div className="flex w-[160px] shrink-0 snap-center flex-col items-center sm:w-[172px]">
                  <div
                    className={cn(
                      "mx-1.5 flex min-h-[192px] w-[148px] flex-col items-center justify-between rounded-[22px] border p-3 text-center sm:w-[158px]",
                      pass.legendVault.availableCount > 0
                        ? "border-[#F5B82E] bg-gradient-to-b from-[#2F2110] to-[#121024] shadow-[0_10px_28px_rgba(245,184,46,0.26)]"
                        : "border-dashed border-[#F5B82E]/40 bg-[#0D142C]/80",
                    )}
                  >
                    <span className="text-[10.5px] font-black text-[#FDE047] whitespace-nowrap">
                      خزنة الأساطير +30
                    </span>

                    <div className="my-2 size-[68px] overflow-hidden rounded-[16px] border-2 border-[#F5B82E]/70 bg-[#141126]">
                      <img
                        src={grandChestArtwork}
                        alt="صندوق الأساطير"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <p className="font-display text-[11.5px] font-extrabold leading-tight text-white tabular-nums">
                      كل +{POST_30_VAULT_STEP_POINTS} نقطة إضافية
                    </p>

                    <div className="mt-2 w-full">
                      {pass.legendVault.availableCount > 0 ? (
                        <button
                          type="button"
                          onClick={handleClaimLegendVault}
                          className="inline-flex h-8 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FDE047] px-2 text-[11.5px] font-black text-[#111827] shadow-sm transition active:scale-95 whitespace-nowrap"
                        >
                          فتح ({pass.legendVault.availableCount})
                        </button>
                      ) : (
                        <span className="inline-flex h-8 w-full items-center justify-center text-[10.5px] font-bold text-slate-400 tabular-nums whitespace-nowrap">
                          مفتوحة: {pass.legendVault.claimedCount}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Rail Termination +30 */}
                  <div className="relative my-3.5 flex h-14 w-full items-center justify-center">
                    <div className="relative flex h-8 w-full items-center" aria-hidden="true">
                      <div
                        className="absolute inset-y-1.5 right-0 w-1/2 opacity-70"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(90deg, rgba(245,184,46,0.35) 0 4px, transparent 4px 14px)",
                        }}
                      />
                      <div className="relative flex h-4 flex-1 flex-col justify-between">
                        <div className="h-[3px] w-full bg-slate-600/75">
                          <div
                            className="h-full bg-[#F5B82E] transition-all duration-300"
                            style={{
                              width: `${pass.legendVault.maxTierReached ? Math.max(12, pass.legendVault.progressPct) : 0}%`,
                            }}
                          />
                        </div>
                        <div className="h-[3px] w-full bg-slate-600/75">
                          <div
                            className="h-full bg-[#F5B82E] transition-all duration-300"
                            style={{
                              width: `${pass.legendVault.maxTierReached ? Math.max(12, pass.legendVault.progressPct) : 0}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div className="w-10 shrink-0" />
                      <div className="flex-1" />
                    </div>
                    <div
                      className={cn(
                        "absolute z-10 grid size-11 place-items-center rounded-full border-2 font-display text-[12px] font-black tabular-nums",
                        pass.legendVault.availableCount > 0
                          ? "border-[#FEF08A] bg-gradient-to-b from-[#FDE047] to-[#D97706] text-[#111827] ring-4 ring-[#F5B82E]/30"
                          : "border-dashed border-[#F5B82E]/50 bg-[#0D142C] text-[#F5B82E]",
                      )}
                    >
                      +30
                    </div>
                  </div>

                  <div className="px-1.5 text-center">
                    <p className="line-clamp-1 text-[11.5px] font-extrabold text-[#FDE047]">
                      ما بعد التاج
                    </p>
                    <p className="mt-0.5 font-display text-[10.5px] font-bold tabular-nums text-slate-400">
                      متكرر بلا حد
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile Milestone Jumpers */}
              <div className="mb-3 flex items-center justify-center gap-1.5 px-4 sm:hidden">
                {MILESTONE_JUMPS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => jumpToStation(m)}
                    className={cn(
                      "min-w-[32px] rounded-lg px-2 py-1 font-display text-[11px] font-extrabold tabular-nums transition",
                      selectedTierNum === m
                        ? "bg-[#F5B82E] text-[#111827]"
                        : "border border-white/10 bg-[#101836] text-slate-300",
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {/* Bottom Subway Platform Safety Stripe */}
              <div
                className="h-1.5 w-full opacity-90"
                style={{
                  background:
                    "repeating-linear-gradient(45deg, #F5B82E 0 12px, #0F172A 12px 24px)",
                }}
              />
            </section>

            {/* Selected Station Spotlight Inspector */}
            <section
              aria-label="تفاصيل المحطة المختارة"
              className="rounded-[24px] border border-white/15 bg-[#0D152E] p-4 shadow-lg sm:p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                  <RewardArtwork
                    reward={selectedTier.reward}
                    isMilestone={selectedTier.isMilestone}
                    isGrandFinale={selectedTier.isGrandFinale}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-slate-300/80 tabular-nums">
                      <span className="font-black text-[#2DD4BF]">
                        المحطة {selectedTier.tier} من {pass.totalTiers}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{getRewardKindLabel(selectedTier.reward)}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        المطلوب {selectedTier.requiredPoints.toLocaleString("en-US")} نقطة
                      </span>
                    </div>
                    <h3 className="mt-0.5 font-display text-[17px] font-black text-white">
                      {selectedTier.titleAr} — {selectedTier.reward.labelAr}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-300/85">
                      {selectedTier.subtitleAr}
                      {selectedTier.claimed && formatClaimDateAr(selectedTier.claimedAt)
                        ? ` · استُلمت في ${formatClaimDateAr(selectedTier.claimedAt)}`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {selectedTier.reward.cosmeticId && selectedTier.claimed && (
                    <Link
                      to="/profile"
                      onMouseEnter={() => prefetchRoute("/profile")}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#2DD4BF]/40 bg-[#2DD4BF]/12 px-4 text-xs font-extrabold text-[#5EEAD4] transition hover:bg-[#2DD4BF]/20 whitespace-nowrap"
                    >
                      جرّب الزينة بالخزانة ←
                    </Link>
                  )}

                  {selectedTier.claimable ? (
                    <button
                      type="button"
                      onClick={() => handleClaimTier(selectedTier)}
                      className={cn(
                        "inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-5 text-xs font-black transition active:scale-95 whitespace-nowrap sm:w-auto",
                        selectedNeedsKeyRoom
                          ? "border border-white/20 bg-white/10 text-white hover:bg-white/15"
                          : "bg-gradient-to-r from-[#F59E0B] to-[#FDE047] text-[#111827] shadow-md hover:brightness-105",
                      )}
                    >
                      <span>
                        {selectedNeedsKeyRoom
                          ? `افتح مرحلة (${keysState.keys}/${MAX_KEYS})`
                          : selectedTier.reward.kind === "mystery_chest"
                            ? "فتح الصندوق الآن"
                            : "استلام الجائزة الآن"}
                      </span>
                    </button>
                  ) : selectedTier.claimed ? (
                    <span className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#2DD4BF]/35 bg-[#2DD4BF]/15 px-4 text-xs font-extrabold text-[#5EEAD4] whitespace-nowrap">
                      <Check className="size-4" strokeWidth={2.7} />
                      <span>تمت الإضافة لحسابك</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab("missions")}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-4 text-xs font-bold text-white transition hover:bg-white/15 whitespace-nowrap sm:w-auto tabular-nums"
                    >
                      <Target className="size-3.5 text-[#2DD4BF]" />
                      <span>
                        متبقي {selectedTier.pointsRemaining.toLocaleString("en-US")} نقطة · المهام
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Daily Missions Quick Strip */}
            <section
              aria-label="مهام اليوم السريعة"
              className="overflow-hidden rounded-[24px] border border-white/15 bg-[#0D152E] shadow-lg"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
                <div className="min-w-0">
                  <h2 className="font-display text-[15px] font-black text-white">
                    مهام اليوم · +{DAILY_MISSION_POINTS} نقطة + بونص الثلاثي (+{DAILY_COMBO_BONUS_POINTS})
                  </h2>
                  <p className="text-[11.5px] text-slate-300/80 tabular-nums">
                    {dailyDoneCount} من {pass.dailyMissions.length} مكتملة اليوم · وتتجدد الموجات الأسبوعية (+{WEEKLY_MISSION_POINTS} نقطة) كل {WEEKLY_WAVE_CADENCE_DAYS} أيام
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("missions")}
                  className="shrink-0 text-xs font-extrabold text-[#2DD4BF] hover:underline whitespace-nowrap"
                >
                  كل المهام والتكتيك ←
                </button>
              </div>
              <div className="divide-y divide-white/10">
                {pass.dailyMissions.map((m) => (
                  <MissionListRow
                    key={m.key}
                    mission={m}
                    boostArmed={boostArmed}
                    onClaim={handleClaimMission}
                    onReroll={handleRerollMission}
                  />
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* ================================================================= */
          /* TAB 2: TACTICAL MISSIONS (DAILY COMBO + REROLL + BOOST + WAVES)   */
          /* ================================================================= */
          <div className="mt-4 space-y-5">
            {/* Tactical Boost & Batch Action Strip */}
            <div className="grid gap-3 sm:grid-cols-2">
              {/* Boost Activation Card */}
              <div
                className={cn(
                  "flex items-center justify-between gap-3 rounded-[22px] border px-4 py-3.5 transition",
                  boostArmed
                    ? "border-[#F5B82E] bg-[#241B12]"
                    : "border-white/15 bg-[#0D152E]",
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <RewardArtwork
                    reward={{
                      kind: "boost",
                      boostCharges: 1,
                      labelAr: "تعزيز",
                      shortLabelAr: "×1.5",
                    }}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-black text-white tabular-nums">
                      بطاقات التعزيز (×1.5): {pass.boostCharges}
                    </p>
                    <p className="truncate text-[11px] text-slate-300/80">
                      {boostArmed
                        ? "مُفعّلة! المهمة القادمة تمنح +50% نقاط إضافية"
                        : "وفّرها للمهام الأسبوعية (+300 ← +450 نقطة)"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={pass.boostCharges <= 0}
                  onClick={() => setBoostArmed((v) => !v)}
                  className={cn(
                    "shrink-0 rounded-xl px-3.5 py-2 text-xs font-extrabold transition whitespace-nowrap",
                    pass.boostCharges <= 0
                      ? "cursor-not-allowed bg-white/5 text-slate-500"
                      : boostArmed
                        ? "bg-gradient-to-r from-[#F59E0B] to-[#FDE047] text-[#111827] shadow-sm"
                        : "border border-white/15 bg-white/10 text-white hover:bg-white/15",
                  )}
                >
                  {boostArmed ? "مُفعّل ✓" : "تفعيل ×1.5"}
                </button>
              </div>

              {/* Batch Claim Card */}
              <div className="flex items-center justify-between gap-3 rounded-[22px] border border-white/15 bg-[#0D152E] px-4 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <RewardArtwork
                    reward={{
                      kind: "reroll",
                      rerollCharges: 1,
                      labelAr: "تبديل",
                      shortLabelAr: "تبديل",
                    }}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-black text-white tabular-nums">
                      {pass.claimableMissionsCount > 0
                        ? `${pass.claimableMissionsCount} مهام جاهزة (+${pass.claimableMissionsPoints} نقطة)`
                        : "بطاقات التبديل: " + pass.rerollCharges}
                    </p>
                    <p className="truncate text-[11px] text-slate-300/80">
                      {pass.claimableMissionsCount > 0
                        ? "استلم جميع المهام المكتملة دفعة واحدة"
                        : "بدّل أي مهمة يومية لا تناسبك فورياً"}
                    </p>
                  </div>
                </div>

                {pass.claimableMissionsCount > 0 ? (
                  <button
                    type="button"
                    onClick={handleClaimAllMissions}
                    className="shrink-0 rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#2DD4BF] px-3.5 py-2 text-xs font-black text-[#042F2E] shadow-sm transition hover:brightness-105 whitespace-nowrap"
                  >
                    استلام الكل
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab("track")}
                    className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/15 whitespace-nowrap"
                  >
                    عرض السكة
                  </button>
                )}
              </div>
            </div>

            {/* Section 1: Daily Missions + Daily Triple Combo */}
            <section
              aria-label="المهام اليومية"
              className="overflow-hidden rounded-[24px] border border-white/15 bg-[#0D152E] shadow-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-4">
                <div>
                  <h2 className="font-display text-[16px] font-black text-white">
                    المهام اليومية المتحدّية
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-300/80 tabular-nums">
                    ٣ مهام يومياً (+{DAILY_MISSION_POINTS} نقطة) · أكمل الثلاثي لربح +{DAILY_COMBO_BONUS_POINTS} نقطة بونص
                  </p>
                </div>
                <span className="font-display text-xs font-extrabold tabular-nums text-[#2DD4BF]">
                  {dailyDoneCount} / {pass.dailyMissions.length} اليوم
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {pass.dailyMissions.map((mission) => (
                  <MissionListRow
                    key={mission.key}
                    mission={mission}
                    boostArmed={boostArmed}
                    onClaim={handleClaimMission}
                    onReroll={handleRerollMission}
                  />
                ))}
              </div>

              {/* Daily Triple Combo Bonus Row */}
              <div
                className={cn(
                  "flex flex-wrap items-center justify-between gap-3 border-t border-white/12 px-5 py-3.5",
                  pass.dailyCombo.claimable ? "bg-[#F5B82E]/15" : "bg-[#091024]/70",
                )}
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-black text-white tabular-nums">
                    تحدي الثلاثي اليومي · +{DAILY_COMBO_BONUS_POINTS} نقطة إضافية
                  </p>
                  <p className="text-[11.5px] text-slate-300/80 tabular-nums">
                    أتمم المهام اليومية الـ 3 اليوم ({pass.dailyCombo.completedCount}/3)
                  </p>
                </div>
                {pass.dailyCombo.claimable ? (
                  <button
                    type="button"
                    onClick={handleClaimDailyCombo}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FDE047] px-4 text-xs font-black text-[#111827] shadow-sm transition hover:brightness-105 whitespace-nowrap"
                  >
                    <span>استلام +{DAILY_COMBO_BONUS_POINTS}</span>
                  </button>
                ) : pass.dailyCombo.claimed ? (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2DD4BF] whitespace-nowrap">
                    <Check className="size-4" strokeWidth={2.5} />
                    <span>مكتمل اليوم</span>
                  </span>
                ) : (
                  <span className="text-xs font-bold text-slate-400 tabular-nums whitespace-nowrap">
                    متبقي {3 - pass.dailyCombo.completedCount} مهام
                  </span>
                )}
              </div>
            </section>

            {/* Section 2: Active Weekly Waves */}
            <section aria-label="المهام الأسبوعية النشطة" className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                <div>
                  <h2 className="font-display text-[16px] font-black text-white">
                    الموجات الأسبوعية التنافسية
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-300/80 tabular-nums">
                    تنزل موجة كل {WEEKLY_WAVE_CADENCE_DAYS} أيام لمدة {WEEKLY_WAVE_DURATION_DAYS} أيام · +{WEEKLY_MISSION_POINTS} نقطة لكل مهمة
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-300 tabular-nums">
                  {activeWaves.length} موجات نشطة الآن
                </span>
              </div>

              {activeWaves.map((wave) => (
                <div
                  key={wave.waveIndex}
                  className="overflow-hidden rounded-[24px] border border-white/15 bg-[#0D152E] shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-[14.5px] font-black text-white">
                        {wave.titleAr}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] text-slate-300/80 tabular-nums">
                        الأيام {wave.unlockDay}–{wave.expireDay} · +{WEEKLY_MISSION_POINTS} نقطة (أو +450 بالتعزيز)
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FDE047] tabular-nums whitespace-nowrap">
                      <Clock className="size-3.5" />
                      <span>متبقي {wave.daysLeft} أيام</span>
                    </span>
                  </div>
                  <div className="divide-y divide-white/10">
                    {wave.missions.map((mission) => (
                      <MissionListRow
                        key={mission.key}
                        mission={mission}
                        boostArmed={boostArmed}
                        onClaim={handleClaimMission}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </section>

            {/* Upcoming Waves */}
            {upcomingWaves.length > 0 && (
              <section
                aria-label="الموجات القادمة"
                className="overflow-hidden rounded-[24px] border border-white/15 bg-[#0D152E]"
              >
                <div className="border-b border-white/10 px-5 py-3.5">
                  <h2 className="font-display text-[15px] font-black text-white">
                    جدول الموجات القادمة ({upcomingWaves.length})
                  </h2>
                  <p className="mt-0.5 text-[11.5px] text-slate-300/75 tabular-nums">
                    تنزل تلقائياً كل {WEEKLY_WAVE_CADENCE_DAYS} أيام طوال الموسم (25 يوماً)
                  </p>
                </div>
                <div className="divide-y divide-white/10">
                  {upcomingWaves.map((wave) => (
                    <div
                      key={wave.waveIndex}
                      className="flex flex-col gap-1.5 px-5 py-3.5 opacity-80 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-bold text-white">
                          {wave.titleAr}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-slate-300/75">
                          {wave.missions.map((m) => m.titleAr).join(" · ")}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 text-xs font-bold text-slate-300 tabular-nums whitespace-nowrap">
                        <Lock className="size-3.5" />
                        <span>
                          تفتح باليوم {wave.unlockDay} (بعد {wave.daysUntilUnlock} أيام)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Expired Waves */}
            {expiredWaves.length > 0 && (
              <div className="px-1">
                <button
                  type="button"
                  onClick={() => setShowExpiredWaves((v) => !v)}
                  className="text-xs font-bold text-slate-400 transition hover:text-white"
                >
                  {showExpiredWaves
                    ? `إخفاء الموجات المنتهية (${expiredWaves.length})`
                    : `عرض الموجات المنتهية (${expiredWaves.length})`}
                </button>

                {showExpiredWaves && (
                  <div className="mt-2.5 divide-y divide-white/10 overflow-hidden rounded-[22px] border border-white/12 bg-[#0B1228] opacity-75">
                    {expiredWaves.map((wave) => (
                      <div key={wave.waveIndex}>
                        <div className="flex items-center justify-between bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-400 tabular-nums">
                          <span>{wave.titleAr}</span>
                          <span>الأيام {wave.unlockDay}–{wave.expireDay} (انتهت)</span>
                        </div>
                        <div className="divide-y divide-white/10">
                          {wave.missions.map((m) => (
                            <MissionListRow
                              key={m.key}
                              mission={m}
                              boostArmed={boostArmed}
                              onClaim={handleClaimMission}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mystery Chest / Legend Vault Loot Reveal Modal */}
        {openedChest && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={openedChest.headlineAr}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setOpenedChest(null)}
          >
            <div
              className="w-full max-w-md rounded-[28px] border-2 border-[#F5B82E]/70 bg-gradient-to-b from-[#1A1633] to-[#0B1024] p-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.65)] animate-rise"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setOpenedChest(null)}
                  aria-label="إغلاق"
                  className="grid size-8 place-items-center rounded-lg text-slate-300 hover:bg-white/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mx-auto size-24 overflow-hidden rounded-[22px] border-2 border-[#F5B82E] shadow-[0_10px_28px_rgba(245,184,46,0.4)]">
                <img
                  src={
                    openedChest.headlineAr.includes("أساطير") ||
                    openedChest.headlineAr.includes("أبطال")
                      ? grandChestArtwork
                      : mysteryCrateArtwork
                  }
                  alt={openedChest.headlineAr}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <h3 className="mt-4 font-display text-[21px] font-black text-[#FDE047]">
                {openedChest.headlineAr}
              </h3>
              <p className="mt-1 text-xs text-slate-300/85">
                تم فتح الصندوق وإضافة الغنائم مباشرة إلى حسابك
              </p>

              <ul className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/12 bg-black/30 text-start">
                {openedChest.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-extrabold text-white tabular-nums"
                  >
                    <span>{item}</span>
                    <Check className="size-4 text-[#2DD4BF]" strokeWidth={2.7} />
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setOpenedChest(null)}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FDE047] px-5 text-sm font-black text-[#111827] shadow-md transition hover:brightness-105"
              >
                رائع، متابعة المسار
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
