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
/* Clean Geometric Season Ring + Sleek Subway Marker                          */
/* -------------------------------------------------------------------------- */

function SeasonTierRing({
  tier,
  total,
  progressPct,
  isLegend,
}: {
  tier: number;
  total: number;
  progressPct: number;
  isLegend: boolean;
}) {
  const size = 62;
  const stroke = 4.5;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.min(100, Math.max(4, progressPct));
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className="relative grid size-[62px] shrink-0 place-items-center select-none">
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="rgba(15, 23, 42, 0.72)"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={isLegend ? "#F5B82E" : "#2DD4BF"}
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-display text-[15px] font-extrabold text-white tabular-nums">
          {tier}
        </span>
        <span className="mt-0.5 text-[9px] font-semibold text-slate-400 tabular-nums">
          /{total}
        </span>
      </div>
    </div>
  );
}

function SubwayTrainBeacon() {
  return (
    <svg
      viewBox="0 0 34 18"
      className="h-4 w-8 drop-shadow-[0_3px_8px_rgba(45,212,191,0.5)]"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="30" height="12" rx="4.5" fill="#14B8A6" stroke="#99F6E4" strokeWidth="1.2" />
      <rect x="6" y="5" width="8" height="4" rx="1.2" fill="#081226" />
      <rect x="17" y="5" width="10" height="4" rx="1.2" fill="#081226" />
      <rect x="4" y="10.5" width="26" height="1.8" rx="0.9" fill="#FDE047" />
      <circle cx="9.5" cy="15.8" r="1.6" fill="#F5B82E" />
      <circle cx="24.5" cy="15.8" r="1.6" fill="#F5B82E" />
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
      ? "size-14 rounded-2xl"
      : size === "sm"
        ? "size-10 rounded-xl"
        : "size-13 rounded-2xl";

  if (isGrandFinale) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border border-[#F5B82E]/75 bg-[#141126]",
          frameClass,
        )}
      >
        <img
          src={grandChestArtwork}
          alt="صندوق التتويج الأسطوري"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if ((reward.goldenKeys ?? 0) > 0) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border border-[#F5B82E]/70 bg-[#1B1726]",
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
          "relative shrink-0 overflow-hidden border bg-[#16122E]",
          isHeroic ? "border-[#F59E0B]/70" : "border-[#A855F7]/65",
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
          "relative shrink-0 overflow-hidden border border-[#2DD4BF]/60 bg-[#0D1E2E]",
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

  if (reward.kind === "normal_keys") {
    return (
      <div
        className={cn(
          "grid shrink-0 place-items-center border border-[#2DD4BF]/30 bg-[#0D232E] p-2",
          frameClass,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="size-full">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#99F6E4" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="24" r="9.5" fill="none" stroke={`url(#${gradId})`} strokeWidth="4" />
          <circle cx="16" cy="24" r="3" fill="#99F6E4" />
          <path
            d="M25 24 H42 M35 24 V31 M40 24 V29"
            stroke={`url(#${gradId})`}
            strokeWidth="4"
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
          "grid shrink-0 place-items-center border border-[#FB923C]/35 bg-[#261610] p-2",
          frameClass,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="size-full">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path d="M35 8 C26 9 19 15 15 24 L24 33 C33 29 39 22 40 13 Z" fill={`url(#${gradId})`} />
          <circle cx="28" cy="20" r="3" fill="#0F172A" />
          <path d="M14 26 L8 31 L14 33 L17 40 L22 34 Z" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  if (reward.kind === "reroll") {
    return (
      <div
        className={cn(
          "grid shrink-0 place-items-center border border-[#38BDF8]/35 bg-[#0F2036] p-2",
          frameClass,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="size-full">
          <rect x="10" y="9" width="22" height="29" rx="4.5" fill="#172554" stroke="#7DD3FC" strokeWidth="2.2" />
          <rect x="17" y="12" width="22" height="29" rx="4.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" />
          <path
            d="M24 23 A5.5 5.5 0 1 1 24 31 M24 20 V25 H29"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="2.2"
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
          "grid shrink-0 place-items-center border bg-[#1B1830] p-2",
          isMilestone ? "border-[#F5B82E]/45" : "border-[#818CF8]/35",
          frameClass,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="size-full">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect x="9" y="18" width="30" height="22" rx="4" fill="#1E293B" stroke={`url(#${gradId})`} strokeWidth="2.2" />
          <rect x="7" y="13" width="34" height="7" rx="2.5" fill={`url(#${gradId})`} />
          <rect x="21.5" y="13" width="5" height="27" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center border bg-[#12172E] p-2",
        isMilestone ? "border-[#F5B82E]/45" : "border-white/10",
        frameClass,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="size-full">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isMilestone ? "#FDE047" : "#C7D2FE"} />
            <stop offset="100%" stopColor={isMilestone ? "#D97706" : "#6366F1"} />
          </linearGradient>
        </defs>
        <polygon
          points="24,5 40,14 40,34 24,43 8,34 8,14"
          fill="#0B1022"
          stroke={`url(#${gradId})`}
          strokeWidth="2.2"
        />
        <path d="M27 11 L17 26 H24 L21 37 L32 22 H25 Z" fill={`url(#${gradId})`} />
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
  if ((reward.goldenKeys ?? 0) > 0) return "مفتاح ذهبي نادر";
  switch (reward.kind) {
    case "combo":
      return "حزمة مزدوجة";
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

/* -------------------------------------------------------------------------- */
/* Clean Uncluttered Mission Row                                              */
/* -------------------------------------------------------------------------- */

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
        mission.claimable && "bg-[#2DD4BF]/[0.05]",
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-[13.5px] font-bold text-white">
            {mission.titleAr}
          </h4>
          <span
            dir="ltr"
            className={cn(
              "font-display text-[12px] font-bold tabular-nums",
              boostArmed && mission.claimable
                ? "text-[#FDE047]"
                : mission.category === "weekly"
                  ? "text-[#F5B82E]"
                  : "text-[#2DD4BF]",
            )}
          >
            +{effectivePoints}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-3">
          <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-300",
                mission.claimed || mission.completed
                  ? "bg-[#2DD4BF]"
                  : mission.category === "weekly"
                    ? "bg-[#F5B82E]"
                    : "bg-[#2DD4BF]/85",
              )}
              style={{
                width: `${Math.max(mission.current > 0 ? 5 : 0, mission.progressPct)}%`,
              }}
            />
          </div>
          <span className="shrink-0 font-display text-[11px] font-medium tabular-nums text-slate-400">
            {mission.current}/{mission.target} {mission.unitAr}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:ps-3">
        {mission.canReroll && typeof mission.slotIdx === "number" && onReroll && (
          <button
            type="button"
            onClick={() => onReroll(mission.slotIdx!)}
            title="استخدام بطاقة تبديل مهمة"
            className="inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 text-[11.5px] font-semibold text-slate-300 transition hover:bg-white/[0.09] hover:text-white whitespace-nowrap"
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
              "inline-flex h-9 flex-1 items-center justify-center rounded-xl px-4 text-xs font-extrabold transition whitespace-nowrap sm:flex-none",
              boostArmed
                ? "bg-[#F5B82E] text-[#111827] hover:brightness-105"
                : "bg-[#2DD4BF] text-[#042F2E] hover:brightness-105",
            )}
          >
            استلام +{effectivePoints}
          </button>
        ) : mission.claimed ? (
          <span className="inline-flex h-9 items-center gap-1 text-xs font-semibold text-[#2DD4BF] whitespace-nowrap">
            <Check className="size-3.5" strokeWidth={2.5} />
            <span>مستلمة</span>
          </span>
        ) : mission.expired ? (
          <span className="inline-flex h-9 items-center gap-1 text-xs text-slate-500 whitespace-nowrap">
            <Clock className="size-3.5" />
            <span>منتهية</span>
          </span>
        ) : (
          <Link
            to={mission.href}
            onMouseEnter={() => prefetchRoute(mission.href)}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-xl border border-white/12 bg-white/[0.06] px-3.5 text-xs font-semibold text-white transition hover:bg-white/[0.12] whitespace-nowrap sm:flex-none"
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
  const [showUpcomingWaves, setShowUpcomingWaves] = useState(false);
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
    const step = 300;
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
    }, 1500);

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
    if (res.cosmeticsUnlocked.length > 0) parts.push(`${res.cosmeticsUnlocked.length} زينة`);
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

  const trainStationTier = pass.isDeveloperUnlocked
    ? 30
    : pass.nextTier?.tier ?? NIR_PASS_TOTAL_TIERS;

  const heroProgressPct = pass.isDeveloperUnlocked
    ? 100
    : pass.nextTier
      ? pass.overallProgressPct
      : pass.legendVault.progressPct;

  return (
    <div className="min-h-screen bg-[#080D1B] pb-24 pt-3 text-slate-100">
      <main className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* 1. Minimal Quiet Header Bar */}
        <header className="mb-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              aria-label="العودة إلى الرئيسية"
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#101830] text-slate-200 transition hover:border-white/25 hover:text-white active:scale-95"
            >
              <ArrowRight className="size-4.5" />
            </Link>
            <div className="min-w-0">
              <h1 className="truncate font-display text-[19px] font-extrabold tracking-tight text-white">
                نير باس
              </h1>
              <p className="truncate text-[11.5px] text-slate-400 tabular-nums">
                {pass.seasonEnded
                  ? `الموسم الأول · انتهت المدة`
                  : `الموسم الأول · اليوم ${pass.seasonDayNumber} من ${NIR_PASS_SEASON_DAYS}`}
              </p>
            </div>
          </div>

          {/* Inline Minimal Level & Keys Strip */}
          <div className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/10 bg-[#101830] px-3 py-2 text-xs font-bold tabular-nums whitespace-nowrap">
            <Link
              to="/profile#level-system"
              onMouseEnter={() => prefetchRoute("/profile")}
              className="text-slate-200 hover:text-white"
            >
              <span className="text-[#2DD4BF]">Lv</span> {levelProgress.level}
            </Link>
            <span className="h-3.5 w-[1px] bg-white/12" aria-hidden="true" />
            <span className="text-slate-200">
              <span className="text-slate-400">مفاتيح </span>
              {keysState.keys}/{MAX_KEYS}
            </span>
            <span className="h-3.5 w-[1px] bg-white/12" aria-hidden="true" />
            <span className="text-[#F5B82E]">ذهبي {keysState.goldenKeys}</span>
          </div>
        </header>

        {/* 2. Sleek Single-Line Developer Strip (Verified Admin Only) */}
        {pass.isDeveloperUnlocked && (
          <section
            aria-label="أدوات المطور لفتح كل الجوائز"
            className="mb-4 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#F5B82E]/35 bg-[#171322] px-4 py-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[#FDE047]">
              <Unlock className="size-4 shrink-0" />
              <span>وضع المطور · المحطات الـ 30 مفتوحة</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {pass.claimableCount > 0 && (
                <button
                  type="button"
                  onClick={handleClaimAllTiers}
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#F5B82E] px-3 text-[11px] font-extrabold text-[#111827] hover:brightness-105 whitespace-nowrap"
                >
                  <Sparkles className="size-3" />
                  <span>استلام الكل ({pass.claimableCount})</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleDevGrantPoints}
                className="inline-flex h-8 items-center rounded-lg border border-white/12 bg-white/[0.06] px-2.5 text-[11px] font-semibold text-[#5EEAD4] hover:bg-white/[0.12] whitespace-nowrap"
              >
                +600 نقطة
              </button>
              <button
                type="button"
                onClick={handleDevResetProgress}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 text-[11px] font-semibold text-slate-300 hover:bg-white/[0.1] whitespace-nowrap"
              >
                <RotateCcw className="size-3" />
                <span>تصفير</span>
              </button>
            </div>
          </section>
        )}

        {/* 3. Calm Architectural Hero Banner (Zero Hazard Stripes) */}
        <section
          aria-label="ملخص موسم نير باس"
          className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0E162B] p-5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]"
        >
          <img
            src={subwayHeroArtwork}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(14,22,43,0.97) 0%, rgba(14,22,43,0.88) 55%, rgba(14,22,43,0.58) 100%)",
            }}
          />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <SeasonTierRing
                tier={pass.currentTier}
                total={pass.totalTiers}
                progressPct={heroProgressPct}
                isLegend={pass.seasonRank.id === "legend" || pass.seasonRank.id === "master"}
              />

              <div className="min-w-0 flex-1">
                <p className="text-[11.5px] font-semibold text-[#FDE047]">
                  {pass.seasonRank.titleAr}
                  {pass.seasonRank.nextRankTitleAr ? (
                    <span className="text-slate-400">
                      {" "}· متبقي {pass.seasonRank.pointsToNextRank.toLocaleString("en-US")} لـ «
                      {pass.seasonRank.nextRankTitleAr}»
                    </span>
                  ) : null}
                </p>

                <h2 className="mt-0.5 font-display text-[23px] font-extrabold leading-tight text-white tabular-nums">
                  {pass.passPoints.toLocaleString("en-US")}{" "}
                  <span className="text-[13px] font-semibold text-slate-400">نقطة</span>
                </h2>

                <p className="mt-0.5 truncate text-[11.5px] text-slate-300/80 tabular-nums">
                  {pass.nextTier && !pass.isDeveloperUnlocked
                    ? `المحطة القادمة ${pass.nextTier.tier}: ${pass.nextTier.reward.shortLabelAr} (بعد ${pass.nextTier.pointsRemaining} ن)`
                    : pass.isDeveloperUnlocked
                      ? `المسار مفتوح بالكامل (${pass.claimedCount}/${pass.totalTiers} مستلمة)`
                      : pass.legendVault.availableCount > 0
                        ? `صندوق الأساطير جاهز للفتح (${pass.legendVault.availableCount})`
                        : `متبقي ${pass.legendVault.pointsUntilNextVault} نقطة لصندوق الأساطير`}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              {pass.claimableCount > 0 ? (
                <button
                  type="button"
                  onClick={handleClaimAllTiers}
                  className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#F5B82E] px-5 text-xs font-extrabold text-[#111827] shadow-sm transition hover:brightness-105 whitespace-nowrap sm:w-auto"
                >
                  استلام الجوائز ({pass.claimableCount})
                </button>
              ) : pass.legendVault.availableCount > 0 ? (
                <button
                  type="button"
                  onClick={handleClaimLegendVault}
                  className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#F5B82E] px-5 text-xs font-extrabold text-[#111827] shadow-sm transition hover:brightness-105 whitespace-nowrap sm:w-auto"
                >
                  فتح صندوق الأساطير ({pass.legendVault.availableCount})
                </button>
              ) : pass.claimableMissionsCount > 0 ? (
                <button
                  type="button"
                  onClick={handleClaimAllMissions}
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#2DD4BF] px-5 text-xs font-extrabold text-[#042F2E] shadow-sm transition hover:brightness-105 whitespace-nowrap sm:w-auto"
                >
                  <Target className="size-4" />
                  <span>استلام المهام (+{pass.claimableMissionsPoints})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveTab("missions")}
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#2DD4BF] px-5 text-xs font-extrabold text-[#042F2E] shadow-sm transition hover:brightness-105 whitespace-nowrap sm:w-auto"
                >
                  <Target className="size-4" />
                  <span>المهام والتحديات</span>
                </button>
              )}
            </div>
          </div>

          {/* Slim Clean Progress Bar */}
          <div className="relative mt-4">
            <div className="h-[6px] w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(pass.passPoints > 0 || pass.isDeveloperUnlocked ? 3 : 0, heroProgressPct)}%`,
                  background: "linear-gradient(90deg, #2DD4BF 0%, #F5B82E 100%)",
                }}
              />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 tabular-nums">
              <span>
                المستلمة {pass.claimedCount}/{pass.totalTiers} · تعزيز {pass.boostCharges} · تبديل {pass.rerollCharges}
              </span>
              <span className="font-semibold text-slate-300">{heroProgressPct}%</span>
            </div>
          </div>
        </section>

        {/* 4. Clean View Switcher + Milestone Jumpers */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="أقسام نير باس"
            className="grid w-full grid-cols-2 gap-1 rounded-xl border border-white/10 bg-[#0E162B] p-1 sm:w-auto sm:min-w-[300px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "track"}
              onClick={() => setActiveTab("track")}
              className={cn(
                "h-9 rounded-lg px-4 text-xs transition whitespace-nowrap",
                activeTab === "track"
                  ? "bg-white/12 font-bold text-white"
                  : "font-medium text-slate-400 hover:text-white",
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
                "h-9 rounded-lg px-4 text-xs transition whitespace-nowrap",
                activeTab === "missions"
                  ? "bg-white/12 font-bold text-white"
                  : "font-medium text-slate-400 hover:text-white",
              )}
            >
              {pass.claimableMissionsCount > 0
                ? `المهام (${pass.claimableMissionsCount})`
                : "المهام"}
            </button>
          </div>

          {activeTab === "track" && (
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => jumpToStation(defaultFocusTier)}
                className="h-8 rounded-lg border border-[#2DD4BF]/35 bg-[#2DD4BF]/10 px-2.5 text-[11px] font-bold text-[#5EEAD4] hover:bg-[#2DD4BF]/20 whitespace-nowrap"
              >
                الحالية ({defaultFocusTier})
              </button>
              {MILESTONE_JUMPS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => jumpToStation(m)}
                  className={cn(
                    "grid h-8 min-w-[30px] place-items-center rounded-lg px-1.5 font-display text-[11px] font-bold tabular-nums transition",
                    selectedTierNum === m
                      ? "bg-[#F5B82E] text-[#111827]"
                      : "text-slate-400 hover:bg-white/[0.06] hover:text-white",
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* TAB 1: CLEAN HORIZONTAL SUBWAY PASS TRACK                         */}
        {/* ================================================================= */}
        {activeTab === "track" ? (
          <div className="mt-4 space-y-4">
            <section
              aria-label="سكة محطات نير باس"
              className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0B1224] py-4"
            >
              <div className="mb-3 flex items-center justify-between gap-2 px-4 sm:px-5">
                <h2 className="font-display text-sm font-bold text-white">
                  المسار المجاني · ٣٠ محطة
                </h2>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollRailBy("prev")}
                    aria-label="المحطات السابقة"
                    className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.09] hover:text-white"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRailBy("next")}
                    aria-label="المحطات التالية"
                    className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.09] hover:text-white"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                </div>
              </div>

              {/* Clean Horizontal Snap Track */}
              <div
                ref={railRef}
                className="no-scrollbar flex snap-x snap-mandatory items-stretch overflow-x-auto px-4 pb-1 pt-1 sm:px-5"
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
                      className="flex w-[140px] shrink-0 snap-center flex-col items-center sm:w-[148px]"
                    >
                      {/* Clean Reward Tile (Zero Internal Noise) */}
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
                          "relative mx-1.5 flex min-h-[156px] w-[126px] cursor-pointer flex-col items-center justify-between rounded-2xl border p-3 text-center transition-all duration-150 sm:w-[134px]",
                          tier.isGrandFinale || hasRareGolden
                            ? "border-[#F5B82E]/50 bg-[#181526]"
                            : tier.claimable
                              ? "border-[#2DD4BF]/80 bg-[#0F242E] shadow-[0_0_20px_-6px_rgba(45,212,191,0.4)]"
                              : tier.claimed
                                ? "border-white/8 bg-[#101830]/75 opacity-85"
                                : "border-white/10 bg-[#111A33]",
                          isSelected &&
                            "ring-2 ring-[#F5B82E] ring-offset-2 ring-offset-[#0B1224]",
                          isJustClaimed && "scale-[1.03]",
                        )}
                      >
                        <div className="mt-1">
                          <RewardArtwork
                            reward={tier.reward}
                            isMilestone={tier.isMilestone}
                            isGrandFinale={tier.isGrandFinale}
                            size="md"
                          />
                        </div>

                        <p
                          dir="auto"
                          className="mt-2 line-clamp-2 font-display text-[12px] font-bold leading-snug text-white tabular-nums"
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
                                "inline-flex h-7 w-full items-center justify-center rounded-lg px-2 text-[11px] font-extrabold whitespace-nowrap",
                                keyRoomBlocked
                                  ? "bg-white/10 text-white"
                                  : tier.isGrandFinale || hasRareGolden
                                    ? "bg-[#F5B82E] text-[#111827]"
                                    : "bg-[#2DD4BF] text-[#042F2E]",
                              )}
                            >
                              {keyRoomBlocked
                                ? "افتح مرحلة"
                                : tier.reward.kind === "mystery_chest"
                                  ? "افتح"
                                  : "استلام"}
                            </button>
                          ) : tier.claimed ? (
                            <span className="inline-flex h-7 w-full items-center justify-center gap-1 text-[11px] font-semibold text-[#2DD4BF] whitespace-nowrap">
                              <Check className="size-3.5" strokeWidth={2.5} />
                              <span>مستلمة</span>
                            </span>
                          ) : (
                            <span className="inline-flex h-7 w-full items-center justify-center gap-1 text-[10.5px] font-medium text-slate-400 tabular-nums whitespace-nowrap">
                              <Lock className="size-3 opacity-75" />
                              <span>{tier.requiredPoints.toLocaleString("en-US")}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Clean Minimal Rail Line & Numbered Station Token */}
                      <div className="relative my-3 flex h-11 w-full items-center justify-center">
                        {isTrainHere && (
                          <div className="pointer-events-none absolute -top-3.5 z-20">
                            <SubwayTrainBeacon />
                          </div>
                        )}

                        <div className="flex w-full items-center" aria-hidden="true">
                          <div className="h-[3px] flex-1 bg-white/10">
                            <div
                              className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#F5B82E] transition-all duration-300"
                              style={{ width: `${entryFillPct}%` }}
                            />
                          </div>
                          <div className="w-9 shrink-0" />
                          <div className="h-[3px] flex-1 bg-white/10">
                            <div
                              className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#F5B82E] transition-all duration-300"
                              style={{ width: `${exitFillPct}%` }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedTierNum(tier.tier)}
                          aria-label={`محطة ${tier.tier}: ${tier.titleAr}`}
                          className={cn(
                            "absolute z-10 grid size-9 place-items-center rounded-full border text-[12px] font-display font-extrabold tabular-nums transition active:scale-95",
                            tier.claimed
                              ? "border-[#2DD4BF] bg-[#2DD4BF] text-[#042F2E]"
                              : tier.claimable
                                ? "border-[#FDE047] bg-[#F5B82E] text-[#111827] ring-3 ring-[#F5B82E]/25"
                                : tier.isMilestone
                                  ? "border-[#F5B82E]/60 bg-[#1B182C] text-[#FDE047]"
                                  : isTrainHere
                                    ? "border-[#2DD4BF] bg-[#0F1B3A] text-[#5EEAD4]"
                                    : "border-white/15 bg-[#101830] text-slate-400",
                          )}
                        >
                          {tier.claimed ? (
                            <Check className="size-4" strokeWidth={2.8} />
                          ) : (
                            String(tier.tier).padStart(2, "0")
                          )}
                        </button>
                      </div>

                      <p
                        className={cn(
                          "line-clamp-1 px-1 text-center text-[11px] font-semibold",
                          tier.unlocked ? "text-slate-200" : "text-slate-500",
                        )}
                      >
                        {tier.titleAr}
                      </p>
                    </div>
                  );
                })}

                {/* 30+ Legend Vault Node */}
                <div className="flex w-[148px] shrink-0 snap-center flex-col items-center sm:w-[156px]">
                  <div
                    className={cn(
                      "mx-1.5 flex min-h-[156px] w-[134px] flex-col items-center justify-between rounded-2xl border p-3 text-center",
                      pass.legendVault.availableCount > 0
                        ? "border-[#F5B82E]/75 bg-[#1D1622]"
                        : "border-dashed border-[#F5B82E]/35 bg-[#10162B]",
                    )}
                  >
                    <div className="mt-1 size-13 overflow-hidden rounded-2xl border border-[#F5B82E]/60 bg-[#141126]">
                      <img
                        src={grandChestArtwork}
                        alt="خزنة الأساطير"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 font-display text-[11.5px] font-bold leading-snug text-[#FDE047] tabular-nums">
                      كل +{POST_30_VAULT_STEP_POINTS} نقطة
                    </p>
                    <div className="mt-2 w-full">
                      {pass.legendVault.availableCount > 0 ? (
                        <button
                          type="button"
                          onClick={handleClaimLegendVault}
                          className="inline-flex h-7 w-full items-center justify-center rounded-lg bg-[#F5B82E] px-2 text-[11px] font-extrabold text-[#111827] whitespace-nowrap"
                        >
                          فتح ({pass.legendVault.availableCount})
                        </button>
                      ) : (
                        <span className="inline-flex h-7 w-full items-center justify-center text-[10.5px] font-medium text-slate-400 tabular-nums">
                          مفتوحة: {pass.legendVault.claimedCount}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative my-3 flex h-11 w-full items-center justify-center">
                    <div className="flex w-full items-center" aria-hidden="true">
                      <div className="h-[3px] flex-1 bg-white/10">
                        <div
                          className="h-full bg-[#F5B82E] transition-all duration-300"
                          style={{
                            width: `${pass.legendVault.maxTierReached ? Math.max(12, pass.legendVault.progressPct) : 0}%`,
                          }}
                        />
                      </div>
                      <div className="w-9 shrink-0" />
                      <div className="flex-1" />
                    </div>
                    <div
                      className={cn(
                        "absolute z-10 grid size-9 place-items-center rounded-full border font-display text-[11px] font-extrabold tabular-nums",
                        pass.legendVault.availableCount > 0
                          ? "border-[#FEF08A] bg-[#F5B82E] text-[#111827]"
                          : "border-dashed border-[#F5B82E]/45 bg-[#101830] text-[#F5B82E]",
                      )}
                    >
                      +30
                    </div>
                  </div>

                  <p className="line-clamp-1 px-1 text-center text-[11px] font-semibold text-[#FDE047]">
                    خزنة الأساطير
                  </p>
                </div>
              </div>
            </section>

            {/* Clean Single-Card Selected Station Details */}
            <section
              aria-label="تفاصيل المحطة المختارة"
              className="flex flex-col gap-3.5 rounded-[20px] border border-white/10 bg-[#0E162B] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <RewardArtwork
                  reward={selectedTier.reward}
                  isMilestone={selectedTier.isMilestone}
                  isGrandFinale={selectedTier.isGrandFinale}
                  size="lg"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#2DD4BF] tabular-nums">
                    المحطة {selectedTier.tier} · {getRewardKindLabel(selectedTier.reward)} ·{" "}
                    {selectedTier.requiredPoints.toLocaleString("en-US")} ن
                  </p>
                  <h3 className="mt-0.5 truncate font-display text-[15.5px] font-extrabold text-white">
                    {selectedTier.reward.labelAr}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-slate-400">
                    {selectedTier.subtitleAr}
                    {selectedTier.claimed && formatClaimDateAr(selectedTier.claimedAt)
                      ? ` · استُلمت ${formatClaimDateAr(selectedTier.claimedAt)}`
                      : ""}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {selectedTier.reward.cosmeticId && selectedTier.claimed && (
                  <Link
                    to="/profile"
                    onMouseEnter={() => prefetchRoute("/profile")}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] px-3.5 text-xs font-semibold text-[#5EEAD4] hover:bg-white/[0.1] whitespace-nowrap"
                  >
                    الخزانة ←
                  </Link>
                )}

                {selectedTier.claimable ? (
                  <button
                    type="button"
                    onClick={() => handleClaimTier(selectedTier)}
                    className={cn(
                      "inline-flex h-10 w-full items-center justify-center rounded-xl px-5 text-xs font-extrabold whitespace-nowrap sm:w-auto",
                      selectedNeedsKeyRoom
                        ? "border border-white/15 bg-white/10 text-white"
                        : "bg-[#F5B82E] text-[#111827] hover:brightness-105",
                    )}
                  >
                    {selectedNeedsKeyRoom
                      ? `افتح مرحلة (${keysState.keys}/${MAX_KEYS})`
                      : selectedTier.reward.kind === "mystery_chest"
                        ? "فتح الصندوق"
                        : "استلام الجائزة"}
                  </button>
                ) : selectedTier.claimed ? (
                  <span className="inline-flex h-10 items-center gap-1.5 px-2 text-xs font-bold text-[#2DD4BF] whitespace-nowrap">
                    <Check className="size-4" strokeWidth={2.5} />
                    <span>مضافة لحسابك</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab("missions")}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-4 text-xs font-semibold text-white hover:bg-white/[0.1] whitespace-nowrap sm:w-auto tabular-nums"
                  >
                    <span>متبقي {selectedTier.pointsRemaining} نقطة · المهام</span>
                  </button>
                )}
              </div>
            </section>

            {/* Clean Daily Missions Preview */}
            <section
              aria-label="مهام اليوم"
              className="overflow-hidden rounded-[20px] border border-white/10 bg-[#0E162B]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3.5 sm:px-5">
                <div className="flex items-baseline gap-2">
                  <h2 className="font-display text-sm font-bold text-white">مهام اليوم</h2>
                  <span className="text-[11.5px] text-slate-400 tabular-nums">
                    {dailyDoneCount}/{pass.dailyMissions.length} · +{DAILY_MISSION_POINTS} ن
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("missions")}
                  className="text-xs font-bold text-[#2DD4BF] hover:underline whitespace-nowrap"
                >
                  كل المهام والموجات ←
                </button>
              </div>
              <div className="divide-y divide-white/[0.07]">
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
          /* TAB 2: CLEAN UNCLUTTERED MISSIONS & WAVES                         */
          /* ================================================================= */
          <div className="mt-4 space-y-4">
            {/* Compact Tactical Action Bar */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div
                className={cn(
                  "flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition",
                  boostArmed
                    ? "border-[#F5B82E]/70 bg-[#221A12]"
                    : "border-white/10 bg-[#0E162B]",
                )}
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold text-white tabular-nums">
                    تعزيز النقاط ×1.5 ({pass.boostCharges})
                  </p>
                  <p className="truncate text-[11px] text-slate-400">
                    {boostArmed ? "سيُطبّق على الاستلام القادم" : "يضاعف مكافأة المهمة 50%"}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={pass.boostCharges <= 0}
                  onClick={() => setBoostArmed((v) => !v)}
                  className={cn(
                    "h-9 shrink-0 rounded-xl px-3.5 text-xs font-bold transition whitespace-nowrap",
                    pass.boostCharges <= 0
                      ? "cursor-not-allowed bg-white/[0.04] text-slate-500"
                      : boostArmed
                        ? "bg-[#F5B82E] text-[#111827]"
                        : "border border-white/12 bg-white/[0.07] text-white hover:bg-white/[0.14]",
                  )}
                >
                  {boostArmed ? "مُفعّل ✓" : "تفعيل"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0E162B] px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold text-white tabular-nums">
                    {pass.claimableMissionsCount > 0
                      ? `${pass.claimableMissionsCount} مهام جاهزة (+${pass.claimableMissionsPoints})`
                      : `بطاقات التبديل: ${pass.rerollCharges}`}
                  </p>
                  <p className="truncate text-[11px] text-slate-400">
                    {pass.claimableMissionsCount > 0
                      ? "استلم جميع المهام المكتملة"
                      : "بدّل أي مهمة يومية ببطاقة جديدة"}
                  </p>
                </div>

                {pass.claimableMissionsCount > 0 ? (
                  <button
                    type="button"
                    onClick={handleClaimAllMissions}
                    className="h-9 shrink-0 rounded-xl bg-[#2DD4BF] px-3.5 text-xs font-extrabold text-[#042F2E] whitespace-nowrap"
                  >
                    استلام الكل
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab("track")}
                    className="h-9 shrink-0 rounded-xl border border-white/12 bg-white/[0.06] px-3.5 text-xs font-semibold text-white hover:bg-white/[0.12] whitespace-nowrap"
                  >
                    عرض السكة
                  </button>
                )}
              </div>
            </div>

            {/* Daily Missions + Triple Combo */}
            <section
              aria-label="المهام اليومية"
              className="overflow-hidden rounded-[20px] border border-white/10 bg-[#0E162B]"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] px-4 py-3.5 sm:px-5">
                <div>
                  <h2 className="font-display text-[15px] font-bold text-white">المهام اليومية</h2>
                  <p className="text-[11px] text-slate-400 tabular-nums">
                    +{DAILY_MISSION_POINTS} نقطة للمهمة · بونص الثلاثي +{DAILY_COMBO_BONUS_POINTS}
                  </p>
                </div>
                <span className="font-display text-xs font-bold tabular-nums text-[#2DD4BF]">
                  {dailyDoneCount}/{pass.dailyMissions.length}
                </span>
              </div>

              <div className="divide-y divide-white/[0.07]">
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

              <div
                className={cn(
                  "flex items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-3 sm:px-5",
                  pass.dailyCombo.claimable ? "bg-[#F5B82E]/12" : "bg-black/20",
                )}
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-white tabular-nums">
                    بونص الثلاثي اليومي · +{DAILY_COMBO_BONUS_POINTS} نقطة
                  </p>
                </div>
                {pass.dailyCombo.claimable ? (
                  <button
                    type="button"
                    onClick={handleClaimDailyCombo}
                    className="h-8 shrink-0 rounded-lg bg-[#F5B82E] px-3.5 text-xs font-extrabold text-[#111827] whitespace-nowrap"
                  >
                    استلام
                  </button>
                ) : pass.dailyCombo.claimed ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2DD4BF] whitespace-nowrap">
                    <Check className="size-3.5" />
                    <span>مكتمل</span>
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-400 tabular-nums whitespace-nowrap">
                    {pass.dailyCombo.completedCount}/3
                  </span>
                )}
              </div>
            </section>

            {/* Active Weekly Waves */}
            <section aria-label="الموجات الأسبوعية" className="space-y-3">
              <div className="flex items-baseline justify-between px-1">
                <div>
                  <h2 className="font-display text-[15px] font-bold text-white">الموجات الأسبوعية</h2>
                  <p className="text-[11px] text-slate-400 tabular-nums">
                    موجه كل {WEEKLY_WAVE_CADENCE_DAYS} أيام لمدة {WEEKLY_WAVE_DURATION_DAYS} أيام · +{WEEKLY_MISSION_POINTS} نقطة
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-400 tabular-nums">
                  {activeWaves.length} نشطة
                </span>
              </div>

              {activeWaves.map((wave) => (
                <div
                  key={wave.waveIndex}
                  className="overflow-hidden rounded-[20px] border border-white/10 bg-[#0E162B]"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] px-4 py-3 sm:px-5">
                    <h3 className="truncate font-display text-sm font-bold text-white">
                      {wave.titleAr}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#FDE047] tabular-nums whitespace-nowrap">
                      <Clock className="size-3.5" />
                      <span>متبقي {wave.daysLeft} أيام</span>
                    </span>
                  </div>
                  <div className="divide-y divide-white/[0.07]">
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

            {/* Collapsible Upcoming & Expired Waves (Prevents Scroll Clutter) */}
            {(upcomingWaves.length > 0 || expiredWaves.length > 0) && (
              <div className="flex flex-wrap items-center gap-4 px-1 pt-1">
                {upcomingWaves.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowUpcomingWaves((v) => !v)}
                    className="text-xs font-semibold text-slate-400 transition hover:text-white"
                  >
                    {showUpcomingWaves
                      ? `إخفاء الموجات القادمة (${upcomingWaves.length})`
                      : `عرض الموجات القادمة (${upcomingWaves.length})`}
                  </button>
                )}

                {expiredWaves.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowExpiredWaves((v) => !v)}
                    className="text-xs font-semibold text-slate-400 transition hover:text-white"
                  >
                    {showExpiredWaves
                      ? `إخفاء الموجات المنتهية (${expiredWaves.length})`
                      : `عرض الموجات المنتهية (${expiredWaves.length})`}
                  </button>
                )}
              </div>
            )}

            {showUpcomingWaves && upcomingWaves.length > 0 && (
              <div className="divide-y divide-white/[0.07] overflow-hidden rounded-[20px] border border-white/10 bg-[#0E162B]/80">
                {upcomingWaves.map((wave) => (
                  <div
                    key={wave.waveIndex}
                    className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white">{wave.titleAr}</p>
                      <p className="truncate text-[11px] text-slate-400">
                        {wave.missions.map((m) => m.titleAr).join(" · ")}
                      </p>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium text-slate-400 tabular-nums whitespace-nowrap">
                      اليوم {wave.unlockDay}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {showExpiredWaves && expiredWaves.length > 0 && (
              <div className="divide-y divide-white/[0.07] overflow-hidden rounded-[20px] border border-white/10 bg-[#0B1122] opacity-75">
                {expiredWaves.map((wave) => (
                  <div key={wave.waveIndex}>
                    <div className="flex items-center justify-between bg-white/[0.03] px-4 py-2 text-[11.5px] font-semibold text-slate-400 tabular-nums">
                      <span>{wave.titleAr}</span>
                      <span>الأيام {wave.unlockDay}–{wave.expireDay}</span>
                    </div>
                    <div className="divide-y divide-white/[0.07]">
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
              className="w-full max-w-md rounded-3xl border border-[#F5B82E]/60 bg-[#12162A] p-6 text-center shadow-2xl animate-rise"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setOpenedChest(null)}
                  aria-label="إغلاق"
                  className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mx-auto size-20 overflow-hidden rounded-2xl border border-[#F5B82E]/70 shadow-lg">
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

              <h3 className="mt-4 font-display text-lg font-extrabold text-[#FDE047]">
                {openedChest.headlineAr}
              </h3>

              <ul className="mt-4 divide-y divide-white/[0.08] rounded-2xl border border-white/10 bg-black/25 text-start">
                {openedChest.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-bold text-white tabular-nums"
                  >
                    <span>{item}</span>
                    <Check className="size-4 text-[#2DD4BF]" strokeWidth={2.5} />
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setOpenedChest(null)}
                className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#F5B82E] px-5 text-sm font-extrabold text-[#111827] hover:brightness-105"
              >
                متابعة
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
