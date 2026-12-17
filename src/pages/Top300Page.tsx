import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  Crown,
  KeyRound,
  Link2,
  LoaderCircle,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserCheck,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { UserAvatar } from "../components/UserAvatar";
import { Button } from "../components/ui/button";
import { getLearningSummary } from "../lib/achievements";
import { getTodayDateKey, useAppUserStats } from "../lib/analytics";
import { useAuth } from "../lib/auth";
import { getCurrentUiLang, getLangInfo, getLocalizedLangName } from "../lib/prefs";
import {
  fetchTodayTop300,
  fetchTop300ForDate,
  formatLeaderboardHours,
  getDominantStudyCategory,
  getPreviousDateKey,
  pulseLearningActivity,
  resolvePublicDisplayName,
  STUDY_CATEGORY_LABELS,
  STUDY_CATEGORY_SHORT_LABELS,
  subscribeTodayTop300,
  useRealStudyTrackerState,
  useTop300PrivacyPrefs,
  type LeaderboardEntry,
  type StudyBreakdown,
  type StudyCategoryKey,
} from "../lib/realStudyTracker";
import { FREE_KEYS_CAP, MAX_KEYS, syncTop300RankRewards, useStageKeys } from "../lib/stageKeys";
import { cn } from "../lib/utils";

const CATEGORY_ORDER: StudyCategoryKey[] = [
  "lessons",
  "stories",
  "vocab",
  "specialties",
  "appUsage",
];

function formatCompactDuration(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  if (s < 60) return `${s}ث`;
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  const remM = m % 60;
  if (h === 0) return `${m}د`;
  return remM === 0 ? `${h}س` : `${h}س ${remM}د`;
}

export function Top300Page() {
  const navigate = useNavigate();
  const { user, profile, signInWithGoogle, signInQuick } = useAuth();
  const tracker = useRealStudyTrackerState();
  const appStats = useAppUserStats();
  const [privacy, updatePrivacy] = useTop300PrivacyPrefs();
  const stageKeys = useStageKeys(tracker.activeLang);

  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [myEntry, setMyEntry] = useState<LeaderboardEntry | null>(null);
  const [dateKey, setDateKey] = useState(tracker.dateKey);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [langFilter, setLangFilter] = useState<string>("all");
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [nicknameDraft, setNicknameDraft] = useState(privacy.customNickname);

  const [authBusy, setAuthBusy] = useState(false);
  const [quickName, setQuickName] = useState("");
  const [showQuickForm, setShowQuickForm] = useState(true);

  const settleClosedDayRewards = useCallback(() => {
    const todayKey = getTodayDateKey();
    const yesterdayKey = getPreviousDateKey(todayKey);
    void fetchTop300ForDate(yesterdayKey)
      .then((res) => {
        const reward = syncTop300RankRewards(res.dateKey, res.myEntry?.rank, todayKey);
        if (!reward) return;
        if (reward.goldenGranted > 0) {
          toast.success(
            `مبروك المركز #${reward.rank} في توب ٣٠٠ أمس! حصلت على +${reward.goldenGranted} مفتاح ذهبي (كل مفتاح يفتح مرحلة)`,
          );
        } else if (reward.normalGranted > 0) {
          toast.success(
            `مبروك المركز #${reward.rank} في توب ٣٠٠ أمس! حصلت على +${reward.normalGranted} مفاتيح للمسار`,
          );
        }
      })
      .catch(() => {});
  }, []);

  const loadLeaderboard = useCallback(
    async (isManual = false) => {
      if (isManual) {
        pulseLearningActivity();
        setRefreshing(true);
      }
      try {
        const res = await fetchTodayTop300();
        setEntries(res.entries);
        setMyEntry(res.myEntry);
        setDateKey(res.dateKey);
        settleClosedDayRewards();
      } catch {
        if (isManual) toast.error("تعذر تحديث القائمة حالياً");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [settleClosedDayRewards],
  );

  useEffect(() => {
    settleClosedDayRewards();
    const unsubscribe = subscribeTodayTop300((res) => {
      setEntries(res.entries);
      setMyEntry(res.myEntry);
      setDateKey(res.dateKey);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [settleClosedDayRewards]);

  useEffect(() => {
    if (privacyOpen) {
      setNicknameDraft(privacy.customNickname);
    }
  }, [privacyOpen, privacy.customNickname]);

  const availableLangFilters = useMemo(() => {
    const codes = new Set<string>();
    for (const item of entries) {
      if (item.learningLang) codes.add(item.learningLang);
    }
    return Array.from(codes);
  }, [entries]);

  const visibleEntries = useMemo(() => {
    if (langFilter === "all") return entries;
    return entries.filter((e) => e.learningLang === langFilter);
  }, [entries, langFilter]);

  const isRegistered = Boolean(user && user.id !== "guest");
  const myLangInfo = getLangInfo(tracker.activeLang);
  const myPublicName = resolvePublicDisplayName(profile?.name, privacy);
  const mySeconds = Math.max(tracker.todayActiveSeconds, myEntry?.activeSeconds ?? 0);

  const myBreakdown: StudyBreakdown = useMemo(() => {
    const local = tracker.breakdown;
    const remote = myEntry?.breakdown;
    if (!remote) return local;
    return {
      lessons: Math.max(local.lessons, remote.lessons),
      stories: Math.max(local.stories, remote.stories),
      vocab: Math.max(local.vocab, remote.vocab),
      specialties: Math.max(local.specialties, remote.specialties),
      appUsage: Math.max(local.appUsage, remote.appUsage),
    };
  }, [tracker.breakdown, myEntry?.breakdown]);

  const activeBreakdownItems = useMemo(
    () =>
      CATEGORY_ORDER.map((key) => ({
        key,
        label: STUDY_CATEGORY_SHORT_LABELS[key],
        seconds: myBreakdown[key],
      })).filter((item) => item.seconds > 0),
    [myBreakdown],
  );

  const accountLearningSummary = useMemo(
    () => getLearningSummary(tracker.activeLang),
    [tracker.activeLang, mySeconds],
  );

  const handleGoogleSignIn = async () => {
    pulseLearningActivity();
    setAuthBusy(true);
    const err = await signInWithGoogle();
    setAuthBusy(false);
    if (err) {
      toast.error(err);
    } else {
      toast.success("تم ربط حساب Google وتثبيت وقتك في التوب ٣٠٠");
      void loadLeaderboard(false);
    }
  };

  const handleQuickRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    pulseLearningActivity();
    if (!quickName.trim()) {
      toast.error("اكتب اسمك أولاً");
      return;
    }
    setAuthBusy(true);
    const err = await signInQuick({ name: quickName.trim(), provider: "email" });
    setAuthBusy(false);
    if (err) {
      toast.error(err);
    } else {
      toast.success("تم إنشاء حسابك وربط وقتك الفعلي بالتوب ٣٠٠");
      setQuickName("");
      setShowQuickForm(false);
      void loadLeaderboard(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-md px-5 pb-20 pt-4 sm:max-w-2xl lg:max-w-4xl">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-20 -mx-5 flex h-14 items-center justify-between border-b border-border/60 bg-background/85 px-5 backdrop-blur-md">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="رجوع"
          className="flex size-11 items-center justify-center rounded-full text-foreground transition hover:bg-muted active:scale-95"
        >
          <ArrowRight className="size-5" />
        </button>

        <div className="min-w-0 text-center">
          <h1 className="truncate text-base font-bold leading-tight">التوب ٣٠٠ اليوم</h1>
          <p className="font-display flex items-center justify-center gap-1.5 text-[11px] tabular-nums text-muted-foreground">
            <span className="inline-block size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{dateKey} · مباشر وحقيقي</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            pulseLearningActivity();
            setPrivacyOpen(true);
          }}
          aria-label="إعدادات الخصوصية"
          className="flex size-11 items-center justify-center rounded-full text-foreground transition hover:bg-muted active:scale-95"
        >
          <ShieldCheck className="size-5 text-primary" />
        </button>
      </header>

      {/* Personal Real-Time Account Card */}
      <section aria-label="ملخص حسابك ووقتك اليوم" className="mt-4">
        <div className="surface rounded-2xl p-4">
          {isRegistered ? (
            <>
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <UserAvatar
                    src={privacy.hideAvatarInTop300 ? undefined : profile?.avatarSrc}
                    name={myPublicName}
                    className="size-12 shrink-0 ring-1 ring-border"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-bold text-foreground">{myPublicName}</p>
                      {tracker.isCloudVerified ? (
                        <span className="shrink-0 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          · Google سحابي
                        </span>
                      ) : tracker.isCloudSynced ? (
                        <span className="shrink-0 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          · متزامن سحابياً للجميع
                        </span>
                      ) : (
                        <span className="shrink-0 text-[10px] font-medium text-amber-600 dark:text-amber-400">
                          · محلي
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {myLangInfo.flag} {myLangInfo.name}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-left">
                  <p className="font-display text-sm font-bold tabular-nums text-foreground">
                    {formatLeaderboardHours(mySeconds)}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-muted-foreground tabular-nums">
                    {!privacy.showInTop300
                      ? "مخفي بالخصوصية"
                      : myEntry
                        ? `#${myEntry.rank} · ${myEntry.tierLabel}`
                        : mySeconds > 0
                          ? entries.length >= 300
                            ? "خارج أول 300 حالياً"
                            : "تم التسجيل · يظهر الآن"
                          : "تفاعل في أي قسم للبدء"}
                  </p>
                </div>
              </div>

              {/* Live Category Breakdown + Account Progress (Proving it is NOT restricted to levels) */}
              {(activeBreakdownItems.length > 0 || accountLearningSummary.wordsLearned > 0) && (
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border/60 pt-3 text-[11px] sm:grid-cols-3">
                  {activeBreakdownItems.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between rounded-xl border border-border/60 bg-background/60 px-2.5 py-1.5"
                    >
                      <span className="truncate text-muted-foreground">{item.label}</span>
                      <span className="font-display font-bold tabular-nums text-foreground">
                        {formatCompactDuration(item.seconds)}
                      </span>
                    </div>
                  ))}
                  {accountLearningSummary.wordsLearned > 0 && (
                    <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/60 px-2.5 py-1.5">
                      <span className="truncate text-muted-foreground">كلمات الحساب</span>
                      <span className="font-display font-bold tabular-nums text-primary">
                        {accountLearningSummary.wordsLearned.toLocaleString("en-US")}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Live Anti-Idle Status + Google Cloud Upgrade Prompt if Local Account */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn(
                      "inline-block size-2 rounded-full",
                      tracker.isTrackingNow ? "bg-emerald-500" : "bg-amber-500",
                    )}
                  />
                  <span>{getLeaderboardPauseSummary(tracker.pauseReason, tracker.activeCategory)}</span>
                </span>
                <div className="flex items-center gap-3">
                  {!tracker.isCloudVerified && (
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() => void handleGoogleSignIn()}
                      className="font-semibold text-primary underline underline-offset-2"
                    >
                      ربط سحابي بـ Google
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      pulseLearningActivity();
                      setPrivacyOpen(true);
                    }}
                    className="font-semibold text-foreground/80 underline underline-offset-2"
                  >
                    {privacy.showInTop300 ? "الخصوصية" : "مخفي"}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <UserCheck className="size-4 shrink-0 text-primary" />
                    <span>
                      {myEntry
                        ? `أنت ظاهر الآن في التوب ٣٠٠ (#${myEntry.rank}) باسم «${myPublicName}»`
                        : "أضف اسمك ليظهر بدلاً من الرمز المؤقت"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {mySeconds > 0
                      ? `تم احتساب ${formatLeaderboardHours(mySeconds)} تلقائياً بدون خمول — اكتب اسمك أدناه أو اربط Google ليظهر اسمك الحقيقي بدلاً من «${myPublicName}».`
                      : "يُحسب وقتك الفعلي من الدروس والقصص والقاموس والكرتون والمساعد الذكي والتفاعل النشط تلقائياً، وبإمكانك إضافة اسمك الحقيقي في أي وقت."}
                  </p>
                </div>
                {mySeconds > 0 && (
                  <div className="shrink-0 rounded-xl border border-primary/30 bg-primary/10 px-2.5 py-1.5 text-center">
                    <span className="block text-[10px] text-muted-foreground">
                      {myEntry ? `ترتيبك #${myEntry.rank}` : "رصيدك الآن"}
                    </span>
                    <span className="font-display text-xs font-bold tabular-nums text-primary">
                      {formatLeaderboardHours(mySeconds)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => void handleGoogleSignIn()}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-google-border bg-google px-3 text-xs font-semibold text-google-foreground transition active:scale-[0.98] disabled:opacity-60"
                >
                  {authBusy ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : (
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
                      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
                    </svg>
                  )}
                  <span>دخول وربط عبر Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    pulseLearningActivity();
                    setShowQuickForm((v) => !v);
                  }}
                  className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary px-4 text-xs font-semibold text-foreground transition active:scale-[0.98]"
                >
                  <Link2 className="size-3.5 text-primary" />
                  <span>{showQuickForm ? "إخفاء التسجيل السريع" : "حساب سريع بالاسم"}</span>
                </button>
              </div>

              {showQuickForm && (
                <form
                  onSubmit={(e) => void handleQuickRegister(e)}
                  className="flex gap-2 border-t border-border/60 pt-2.5"
                >
                  <input
                    type="text"
                    maxLength={40}
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="اكتب اسمك للظهور في القائمة..."
                    className="h-11 flex-1 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                  />
                  <Button
                    type="submit"
                    disabled={authBusy}
                    className="h-11 rounded-xl px-4 text-xs font-semibold"
                  >
                    حفظ وتفعيل
                  </Button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Top 300 Key & Golden Key Rewards */}
      <section aria-label="جوائز المفاتيح في التوب ٣٠٠" className="mt-3">
        <div className="surface rounded-2xl p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-foreground">
              <Crown className="size-4 text-reward" />
              <span>جوائز المفاتيح لأوائل التوب ٣٠٠</span>
            </div>
            <div className="flex items-center gap-2.5 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1 text-reward">
                <Crown className="size-3.5" />
                <span className="font-display tabular-nums">{stageKeys.goldenKeys}</span> ذهبي
              </span>
              <span className="inline-flex items-center gap-1 text-primary">
                <KeyRound className="size-3.5" />
                <span className="font-display tabular-nums">
                  {stageKeys.keys}/{stageKeys.keys > FREE_KEYS_CAP ? MAX_KEYS : FREE_KEYS_CAP}
                </span>
              </span>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px] sm:grid-cols-4">
            <div className="rounded-xl border border-reward/30 bg-reward/10 px-2.5 py-1.5">
              <span className="font-bold text-reward">المركز #١</span>
              <p className="mt-0.5 text-muted-foreground">٣ مفاتيح ذهبية</p>
            </div>
            <div className="rounded-xl border border-reward/25 bg-reward/5 px-2.5 py-1.5">
              <span className="font-bold text-reward">المركز #٢</span>
              <p className="mt-0.5 text-muted-foreground">مفتاحان ذهبيان</p>
            </div>
            <div className="rounded-xl border border-border bg-muted/40 px-2.5 py-1.5">
              <span className="font-bold text-foreground">المركز #٣</span>
              <p className="mt-0.5 text-muted-foreground">مفتاح ذهبي ١</p>
            </div>
            <div className="rounded-xl border border-border bg-muted/40 px-2.5 py-1.5">
              <span className="font-bold text-foreground">المراكز ٤–١٠</span>
              <p className="mt-0.5 text-muted-foreground">٥ مفاتيح (الحد ١٥)</p>
            </div>
          </div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-muted-foreground">
            تُوزّع الجوائز الساعة 12 ليلاً عند إغلاق اليوم لأصحاب المراكز النهائية فقط (إذا سبقك شخص قبل 12 ليلاً تسقط عنك جائزة ذلك المركز). الحد المجاني {FREE_KEYS_CAP} مفاتيح وتصل بالإعلانات إلى {MAX_KEYS}.
          </p>
        </div>
      </section>

      {/* Toolbar: Language Filter + Real Active Count + Global Daily Usage + Refresh */}
      <section className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Trophy className="size-4 text-primary" />
          <span className="font-semibold text-foreground">أكثر الحسابات نشاطاً وتعلّماً اليوم</span>
          <span className="text-border">·</span>
          <span className="font-display tabular-nums">
            {visibleEntries.length.toLocaleString("en-US")} من 300
          </span>
          <span className="text-border">·</span>
          <span
            className="font-display rounded-md border border-border/70 bg-muted/60 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-foreground/85"
            title="إجمالي ساعات استخدام التطبيق اليوم لكل المستخدمين"
          >
            استخدام الجميع اليوم:{" "}
            {((Math.max(0, Math.floor(appStats.dailyUsageSeconds ?? 0))) / 3600).toLocaleString(
              "en-US",
              { minimumFractionDigits: 1, maximumFractionDigits: 1 },
            )}{" "}
            س
          </span>
        </div>

        <button
          type="button"
          onClick={() => void loadLeaderboard(true)}
          disabled={refreshing}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-foreground transition hover:bg-muted active:scale-95 disabled:opacity-60"
        >
          <RefreshCw className={cn("size-3.5", refreshing && "animate-spin")} />
          <span>تحديث</span>
        </button>
      </section>

      {availableLangFilters.length > 1 && (
        <div
          role="tablist"
          aria-label="تصفية حسب اللغة"
          className="no-scrollbar mt-2.5 flex items-center gap-2 overflow-x-auto pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={langFilter === "all"}
            onClick={() => {
              pulseLearningActivity();
              setLangFilter("all");
            }}
            className={cn(
              "min-h-[36px] shrink-0 rounded-xl border px-3 text-xs font-semibold transition active:scale-95",
              langFilter === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            كل اللغات
          </button>
          {availableLangFilters.map((code) => {
            const info = getLangInfo(code);
            const active = langFilter === code;
            return (
              <button
                key={code}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  pulseLearningActivity();
                  setLangFilter(code);
                }}
                className={cn(
                  "min-h-[36px] shrink-0 rounded-xl border px-3 text-xs font-semibold transition active:scale-95",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {info.flag} {info.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Rectangular Leaderboard List */}
      <section aria-label="قائمة التوب 300" className="mt-3">
        {loading ? (
          <div className="space-y-2.5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[74px] animate-pulse rounded-2xl border border-border/60 bg-card/70"
              />
            ))}
          </div>
        ) : visibleEntries.length === 0 ? (
          <div className="surface rounded-2xl px-5 py-10 text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
              <Clock className="size-6" />
            </div>
            <h2 className="mt-3 text-base font-bold">القائمة بانتظار أول الحسابات النشطة اليوم</h2>
            <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-muted-foreground">
              يُحتسب الوقت الحقيقي من أي قسم في التطبيق: القصص، القاموس، الدروس، التخصصات، الكرتون، أو المحادثة مع NI — دون احتساب الخمول.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                to="/stories"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground transition active:scale-[0.98]"
              >
                اقرأ قصة
              </Link>
              <Link
                to="/words"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground transition active:scale-[0.98]"
              >
                القاموس
              </Link>
              <Link
                to="/learn"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground transition active:scale-[0.98]"
              >
                المراحل
              </Link>
            </div>
          </div>
        ) : (
          <ol className="space-y-2.5">
            {visibleEntries.map((entry) => (
              <LeaderboardRectangleRow
                key={entry.userId}
                entry={entry}
                isMe={Boolean(user && entry.userId === user.id)}
              />
            ))}
          </ol>
        )}
      </section>

      {/* Anti-Idle & Multi-Area Scope Footnote */}
      <div className="mt-5 flex items-start gap-2 rounded-2xl border border-border/70 bg-card/60 px-3.5 py-3 text-[11px] leading-relaxed text-muted-foreground">
        <Lock className="mt-0.5 size-3.5 shrink-0 text-primary" />
        <p>
          يُحتسب الوقت الحقيقي للحسابات المسجّلة عبر جميع أقسام التطبيق (القصص، القاموس، الجمل، المراحل، التخصصات، الكرتون، والمحادثة مع NI)، ويتوقف تلقائياً عند الخمول أو ترك الشاشة دون تفاعل، مع إخفاء البريد الإلكتروني بالكامل.
        </p>
      </div>

      {/* Privacy & Anti-Idle Rules Sheet */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="الخصوصية ومراقب التعلّم"
          className="fixed inset-0 z-50 flex items-end justify-center bg-background/75 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="surface w-full max-w-md animate-rise rounded-t-3xl p-5 sm:rounded-3xl"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-muted-foreground/40 sm:hidden" />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary" />
                <h2 className="text-base font-bold">الخصوصية والتحكّم بالظهور</h2>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="إغلاق"
                className="grid size-10 place-items-center rounded-full bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border/70 bg-background/50">
              <PrivacySwitchRow
                title="الظهور في قائمة التوب ٣٠٠"
                subtitle="عند الإيقاف يُحذف اسمك من القائمة العامة فوراً مع استمرار احتساب وقتك لحسابك"
                checked={privacy.showInTop300}
                onChange={(val) => {
                  updatePrivacy({ showInTop300: val });
                  toast.success(
                    val ? "تم تفعيل ظهورك في التوب ٣٠٠" : "تم إخفاء ظهورك من القائمة العامة",
                  );
                  void loadLeaderboard(false);
                }}
              />
              <PrivacySwitchRow
                title="إخفاء صورتي الشخصية"
                subtitle="استبدال صورتك بأيقونة حيادية في القائمة العامة"
                checked={privacy.hideAvatarInTop300}
                onChange={(val) => {
                  updatePrivacy({ hideAvatarInTop300: val });
                  toast.success(val ? "تم إخفاء صورتك في التوب ٣٠٠" : "تم إظهار صورتك في القائمة");
                  void loadLeaderboard(false);
                }}
              />
              <PrivacySwitchRow
                title="اختصار الاسم للخصوصية"
                subtitle="عرض الاسم الأول والحرف الأول فقط (مثال: عباس ك.)"
                checked={privacy.shortNameMode}
                onChange={(val) => {
                  updatePrivacy({ shortNameMode: val });
                  void loadLeaderboard(false);
                }}
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="privacy-nickname"
                className="block text-xs font-medium text-muted-foreground"
              >
                اسم مستعار عام (اختياري بدل الاسم الشخصي)
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="privacy-nickname"
                  type="text"
                  maxLength={35}
                  value={nicknameDraft}
                  onChange={(e) => setNicknameDraft(e.target.value)}
                  placeholder="مثال: قارئ مثابر"
                  className="h-11 flex-1 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                />
                <Button
                  type="button"
                  className="h-11 rounded-xl px-4 text-xs font-semibold"
                  onClick={() => {
                    updatePrivacy({ customNickname: nicknameDraft.trim() });
                    toast.success("تم تحديث اسم الظهور العام");
                    void loadLeaderboard(false);
                  }}
                >
                  حفظ
                </Button>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-border/70 bg-muted/50 p-3.5 text-[11px] leading-relaxed text-muted-foreground">
              <p className="flex items-center gap-1.5 font-semibold text-foreground">
                <Sparkles className="size-3.5 text-primary" />
                <span>ضمان الخصوصية والعدالة</span>
              </p>
              <ul className="mt-1 space-y-1">
                <li>• بريدك الإلكتروني لا يُخزّن ولا يظهر في القائمة العامة إطلاقاً.</li>
                <li>• يتوقف الحساب الذكي إذا تركت التطبيق أو القراءة دون تفاعل فعلي.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function LeaderboardRectangleRow({
  entry,
  isMe,
}: {
  entry: LeaderboardEntry;
  isMe: boolean;
}) {
  const langInfo = getLangInfo(entry.learningLang);
  const dominantCategory = getDominantStudyCategory(entry.breakdown);

  const rankAccent =
    entry.rank === 1
      ? "text-amber-500 dark:text-amber-400"
      : entry.rank === 2
        ? "text-slate-500 dark:text-slate-300"
        : entry.rank === 3
          ? "text-amber-700 dark:text-amber-500"
          : "text-muted-foreground";

  const tierAccent =
    entry.tierKey === "top3"
      ? "text-amber-600 dark:text-amber-400"
      : entry.tierKey === "top10"
        ? "text-primary"
        : "text-muted-foreground";

  return (
    <li
      className={cn(
        "flex min-h-[74px] items-center justify-between gap-3 rounded-2xl border bg-card px-4 py-3 transition-colors",
        isMe ? "border-primary/50 bg-primary/5" : "border-border",
      )}
    >
      {/* Start Side: Avatar + Name + Learned Language Underneath */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <UserAvatar
          src={entry.avatarUrl}
          name={entry.displayName}
          className="size-11 shrink-0 ring-1 ring-border"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-bold text-foreground">{entry.displayName}</p>
            {isMe && (
              <span className="shrink-0 text-[11px] font-semibold text-primary">· أنت</span>
            )}
          </div>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {langInfo.flag} {getLocalizedLangName(entry.learningLang, getCurrentUiLang())}
            {dominantCategory && (
              <span className="text-[11px] text-muted-foreground/80">
                {" "}
                · {STUDY_CATEGORY_SHORT_LABELS[dominantCategory]}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Opposite End Side: Real Hours + Rank & Classification */}
      <div className="shrink-0 text-left">
        <p className="font-display text-sm font-bold tabular-nums text-foreground">
          {formatLeaderboardHours(entry.activeSeconds)}
        </p>
        <p className="mt-0.5 flex items-center justify-end gap-1.5 text-[11px] font-medium tabular-nums">
          <span className={cn("font-semibold", tierAccent)}>{entry.tierLabel}</span>
          <span className="text-border">·</span>
          <span className={cn("font-display font-bold", rankAccent)}>
            #{entry.rank.toLocaleString("en-US")}
          </span>
        </p>
      </div>
    </li>
  );
}

function PrivacySwitchRow({
  title,
  subtitle,
  checked,
  onChange,
}: {
  title: string;
  subtitle: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-3 text-right transition active:bg-muted/60"
    >
      <div className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-foreground">{title}</span>
        <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
          {subtitle}
        </span>
      </div>
      <span
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition",
          checked ? "bg-primary" : "bg-muted",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-6 rounded-full transition-all",
            checked ? "right-0.5 bg-primary-foreground" : "right-[22px] bg-muted-foreground",
          )}
        />
      </span>
    </button>
  );
}

export function getLeaderboardPauseSummary(
  reason: string | null,
  activeCategory: StudyCategoryKey = "appUsage",
): string {
  switch (reason) {
    case "idle":
      return "متوقف مؤقتاً (لا يوجد تفاعل نشط)";
    case "hidden":
      return "متوقف مؤقتاً (الصفحة في الخلفية)";
    case "not_signed_in":
      return "سجّل حسابك لتثبيت وقتك في التوب ٣٠٠";
    default:
      return `يُحتسب الآن: ${STUDY_CATEGORY_LABELS[activeCategory]}`;
  }
}
