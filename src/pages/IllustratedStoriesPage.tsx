import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { BookmarkCheck, BookOpen, CheckCircle2, ChevronRight, Search } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { IllustratedSceneArt } from "../components/IllustratedSceneArt";
import { Button } from "../components/ui/button";
import {
  ILLUSTRATED_LEVEL_META,
  illustratedStoriesQuery,
  illustratedStoryQuery,
  preloadAiStoryImage,
  useIllustratedStoryProgress,
  type IllustratedLevelCode,
  type IllustratedStorySummary,
} from "../lib/illustratedStories";
import { useNotebookEntries } from "../lib/notebookStore";
import { usePrefs } from "../lib/prefs";
import { cn } from "../lib/utils";

type LevelTab = IllustratedLevelCode | "all";
type StatusFilter = "all" | "unread" | "done";

const LEVEL_TABS: Array<{ id: LevelTab; baseLabel: string }> = [
  { id: "0", baseLabel: "المستوى صفر" },
  { id: "A1", baseLabel: "المستوى A1" },
  { id: "A2", baseLabel: "المستوى A2" },
  { id: "all", baseLabel: "الكل" },
];

const PAGE_BATCH_SIZE = 12;

export function IllustratedStoriesPage() {
  const [prefs] = usePrefs();
  const uiLang = prefs.uiLang || "ar";
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawLevel = (searchParams.get("level") ?? "0").toUpperCase();
  const activeLevel: LevelTab =
    rawLevel === "A1" || rawLevel === "A2" || rawLevel === "ALL"
      ? (rawLevel === "ALL" ? "all" : (rawLevel as IllustratedLevelCode))
      : "0";

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH_SIZE);
  const deferredSearch = useDeferredValue(search);
  const doneSet = useIllustratedStoryProgress(prefs.active);
  const notebookCount = useNotebookEntries(prefs.active).length;
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const query = useQuery(
    illustratedStoriesQuery(prefs.active, uiLang, activeLevel, deferredSearch),
  );
  const allMatchingStories = query.data?.stories ?? [];
  const counts = query.data?.counts ?? { all: 180, "0": 60, A1: 60, A2: 60 };

  const stories = useMemo(() => {
    if (statusFilter === "unread") return allMatchingStories.filter((s) => !doneSet.has(s.id));
    if (statusFilter === "done") return allMatchingStories.filter((s) => doneSet.has(s.id));
    return allMatchingStories;
  }, [allMatchingStories, statusFilter, doneSet]);

  const visibleStories = useMemo(
    () => stories.slice(0, visibleLimit),
    [stories, visibleLimit],
  );
  const hasMore = visibleLimit < stories.length;

  useEffect(() => {
    setVisibleLimit(PAGE_BATCH_SIZE);
  }, [activeLevel, deferredSearch, statusFilter]);

  // Automatic smooth batch loading when user scrolls near the bottom
  useEffect(() => {
    if (!hasMore || !sentinelRef.current) return;
    const node = sentinelRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleLimit((prev) => Math.min(stories.length, prev + PAGE_BATCH_SIZE));
        }
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, stories.length]);

  // Pre-warm top 2 visible story covers + JSON payloads in background
  useEffect(() => {
    if (!allMatchingStories.length) return;
    const timer = window.setTimeout(() => {
      for (const item of allMatchingStories.slice(0, 2)) {
        preloadAiStoryImage(item.aiArtId);
        void queryClient.prefetchQuery(illustratedStoryQuery(prefs.active, uiLang, item.id));
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [allMatchingStories, prefs.active, uiLang, queryClient]);

  const prefetchStory = (story: IllustratedStorySummary) => {
    preloadAiStoryImage(story.aiArtId);
    void queryClient.prefetchQuery(illustratedStoryQuery(prefs.active, uiLang, story.id));
  };

  const completedInView = useMemo(
    () => allMatchingStories.filter((s) => doneSet.has(s.id)).length,
    [allMatchingStories, doneSet],
  );

  const changeLevel = (next: LevelTab) => {
    const params = new URLSearchParams(searchParams);
    params.set("level", next);
    setSearchParams(params, { replace: true });
  };

  const activeMeta = activeLevel === "all" ? null : ILLUSTRATED_LEVEL_META[activeLevel];

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 pb-20 pt-5 sm:px-6">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button asChild variant="secondary" size="icon" className="size-10 shrink-0 rounded-full">
            <Link to="/" aria-label="رجوع للرئيسية">
              <ChevronRight className="size-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-lg font-bold leading-tight sm:text-xl">القصص المصوّرة</h1>
            <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
              {counts.all} قصة هادئة ولطيفة · {doneSet.size} منجز
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/notebook"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline-offset-4 transition hover:underline whitespace-nowrap"
          >
            <BookmarkCheck className="size-3.5" />
            <span>دفتري ({notebookCount})</span>
          </Link>
          <Link
            to="/stories"
            className="text-xs font-semibold text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline whitespace-nowrap"
          >
            كل القصص
          </Link>
        </div>
      </header>

      {/* Level Switcher */}
      <div
        role="tablist"
        aria-label="مستوى القصص المصورة"
        className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto rounded-xl border border-border bg-muted/60 p-1"
      >
        {LEVEL_TABS.map((tab) => {
          const isActive = activeLevel === tab.id;
          const count = counts[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => changeLevel(tab.id)}
              className={cn(
                "min-h-[38px] flex-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors tabular-nums shrink-0",
                isActive
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.baseLabel} ({count})
            </button>
          );
        })}
      </div>

      {/* Level Hero Showcase (calm AI storybook illustration) */}
      {activeMeta ? (
        <section className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid items-stretch sm:grid-cols-12">
            <div className="sm:col-span-5">
              <IllustratedSceneArt
                mood={activeMeta.code === "0" ? "morning" : activeMeta.code === "A1" ? "meadow" : "sunset"}
                subject={activeMeta.code === "0" ? "book" : activeMeta.code === "A1" ? "bicycle" : "train"}
                accent={activeMeta.code === "0" ? "cup" : activeMeta.code === "A1" ? "flower" : "lantern"}
                aiArtId={activeMeta.heroArtId}
                sceneKey={`level-hero:${activeMeta.code}`}
                storyTitle={activeMeta.shortAr}
                storyArabicTitle={activeMeta.labelAr}
                alt={activeMeta.labelAr}
                priority
                className="h-full"
              />
            </div>
            <div className="flex flex-col justify-center p-5 sm:col-span-7 sm:p-6">
              <p className="text-xs font-medium text-muted-foreground tabular-nums">
                {activeMeta.shortAr} · {activeMeta.wordRangeAr}
              </p>
              <h2 className="mt-1.5 text-lg font-bold text-foreground sm:text-xl">
                {activeMeta.labelAr} — {counts[activeMeta.code]} قصة مصوّرة
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {activeMeta.descAr}
              </p>
              <p className="mt-3 text-xs font-medium text-foreground/80 tabular-nums">
                التقدّم في هذا المستوى: {completedInView} / {allMatchingStories.length || counts[activeMeta.code]} قصة
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="mt-4 grid gap-3 sm:grid-cols-3">
          {(["0", "A1", "A2"] as IllustratedLevelCode[]).map((lvl) => {
            const meta = ILLUSTRATED_LEVEL_META[lvl];
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => changeLevel(lvl)}
                className="group overflow-hidden rounded-2xl border border-border bg-card text-start transition hover:border-primary/40"
              >
                <IllustratedSceneArt
                  mood={lvl === "0" ? "morning" : lvl === "A1" ? "meadow" : "sunset"}
                  subject={lvl === "0" ? "book" : lvl === "A1" ? "bicycle" : "train"}
                  accent={lvl === "0" ? "cup" : lvl === "A1" ? "flower" : "lantern"}
                  aiArtId={meta.heroArtId}
                  sceneKey={`level-hero:${lvl}`}
                  storyTitle={meta.shortAr}
                  storyArabicTitle={meta.labelAr}
                  alt={meta.labelAr}
                  priority
                  className="transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <div className="p-3.5">
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {counts[lvl]} قصة · {meta.wordRangeAr}
                  </p>
                  <p className="mt-1 text-sm font-bold text-foreground">{meta.labelAr}</p>
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* Search & Progress Filter */}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="flex h-11 flex-1 items-center gap-2 rounded-xl border border-border bg-card px-3.5">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            type="search"
            aria-label="ابحث في القصص المصورة"
            placeholder="ابحث بالعنوان أو الكلمة (مثال: cat, bakery, train)..."
            value={search}
            maxLength={100}
            onChange={(e) => setSearch(e.target.value)}
            className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>

        <div
          role="group"
          aria-label="حالة القراءة"
          className="inline-flex h-11 shrink-0 items-center gap-1 rounded-xl border border-border bg-muted/50 p-1"
        >
          {(
            [
              { id: "all", label: "الكل" },
              { id: "unread", label: "لم تُقرأ" },
              { id: "done", label: "المقروءة" },
            ] as Array<{ id: StatusFilter; label: string }>
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={statusFilter === f.id}
              onClick={() => setStatusFilter(f.id)}
              className={cn(
                "h-full rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap",
                statusFilter === f.id
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stories Grid */}
      {query.isPending ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="aspect-[4/3] animate-pulse bg-muted" />
              <div className="space-y-2 p-3.5">
                <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                <div className="h-4 w-40 animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      ) : query.isError ? (
        <div role="alert" className="py-12 text-center text-sm">
          تعذر تحميل القصص المصورة.{" "}
          <Button variant="link" onClick={() => query.refetch()}>
            إعادة المحاولة
          </Button>
        </div>
      ) : stories.length === 0 ? (
        <div className="py-16 text-center">
          <BookOpen className="mx-auto size-8 text-muted-foreground" />
          <h2 className="mt-3 text-base font-semibold">لا توجد قصص مطابقة لبحثك</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            جرّب كلمة بحث أخرى أو غيّر حالة القراءة أو المستوى.
          </p>
        </div>
      ) : (
        <>
          <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStories.map((story, idx) => {
              const isDone = doneSet.has(story.id);
              const displayIndex = String(story.number).padStart(2, "0");
              return (
                <Link
                  key={story.id}
                  to={`/illustrated-stories/${story.id}`}
                  onMouseEnter={() => prefetchStory(story)}
                  onFocus={() => prefetchStory(story)}
                  onTouchStart={() => prefetchStory(story)}
                  style={{ contentVisibility: "auto", containIntrinsicSize: "275px" }}
                  className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/45 active:scale-[0.99]"
                >
                  <IllustratedSceneArt
                    mood={story.coverMood}
                    subject={story.coverSubject}
                    aiArtId={story.aiArtId}
                    storyId={story.id}
                    sceneKey={`${story.id}:cover`}
                    sceneIndex={0}
                    sceneText={story.title}
                    sceneArabic={story.arabicTitle}
                    storyTitle={story.title}
                    storyArabicTitle={story.arabicTitle}
                    alt={story.arabicTitle}
                    coverLabel={`${displayIndex} · ${story.level === "0" ? "صفر" : story.level}`}
                    priority={idx < 3}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                      <span>
                        {displayIndex} · {story.level === "0" ? "صفر" : story.level} · {story.wordCount} كلمة
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 font-semibold text-success">
                          <CheckCircle2 className="size-3.5" />
                          <span>مقروءة</span>
                        </span>
                      )}
                    </div>
                    <h3 dir="auto" className="mt-1.5 line-clamp-1 text-base font-bold text-foreground">
                      {story.arabicTitle}
                    </h3>
                    <p dir="auto" className="mt-0.5 line-clamp-1 text-xs font-medium text-muted-foreground">
                      {story.title}
                    </p>
                    <p className="mt-1.5 line-clamp-1 text-xs text-muted-foreground/80">
                      {story.themeAr} · {story.scenesCount} مشاهد
                    </p>
                  </div>
                </Link>
              );
            })}
          </section>

          {hasMore && (
            <div ref={sentinelRef} className="mt-6 flex flex-col items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setVisibleLimit((prev) => prev + PAGE_BATCH_SIZE)}
                className="h-10 rounded-xl px-6 text-xs font-semibold tabular-nums"
              >
                عرض المزيد ({stories.length - visibleLimit} قصة متبقية)
              </Button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
