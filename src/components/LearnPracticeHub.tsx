import React, { useState } from "react";
import {
  AlignRight,
  Bone,
  BookmarkCheck,
  BookMarked,
  BookOpen,
  Box,
  CalendarCheck,
  Camera,
  Compass,
  Crown,
  Film,
  Flame,
  GitCompare,
  GraduationCap,
  Hand,
  Headphones,
  Image as ImageIcon,
  Keyboard,
  Languages,
  Map as MapIcon,
  MapPin,
  MessageSquare,
  MessagesSquare,
  PenTool,
  Radio,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Trophy,
  Volume2,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { HomeItemId } from "../lib/customization";
import { useNirPass } from "../lib/nirPass";
import { prefetchRoute } from "../lib/routePrefetch";
import { cn } from "../lib/utils";

export type LearnHubTabId = "start" | "read_listen" | "practice" | "tracks";

type JewelTone = "mint" | "gold" | "coral" | "indigo" | "sky" | "rose" | "emerald";

interface HubItemDef {
  id: string;
  homeItemId?: HomeItemId;
  to: string;
  title: string;
  sub: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  tone: JewelTone;
  badge?: number;
}

const HUB_TABS: Array<{ id: LearnHubTabId; label: string }> = [
  { id: "start", label: "ابدأ" },
  { id: "read_listen", label: "اقرأ واستمع" },
  { id: "practice", label: "تمرّن" },
  { id: "tracks", label: "مسارات" },
];

const JEWEL_STYLES: Record<JewelTone, { bg: string; color: string }> = {
  mint: { bg: "rgba(45, 212, 191, 0.14)", color: "#2DD4BF" },
  gold: { bg: "rgba(240, 180, 41, 0.14)", color: "#EAB308" },
  coral: { bg: "rgba(242, 109, 91, 0.15)", color: "#F26D5B" },
  indigo: { bg: "rgba(129, 140, 248, 0.16)", color: "#818CF8" },
  sky: { bg: "rgba(56, 189, 248, 0.15)", color: "#38BDF8" },
  rose: { bg: "rgba(251, 113, 133, 0.15)", color: "#FB7185" },
  emerald: { bg: "rgba(52, 211, 153, 0.15)", color: "#34D399" },
};

export interface LearnPracticeHubProps {
  todayTotalCount: number;
  todayUnreviewedCount: number;
  dueCount: number;
  totalCount: number;
  placementSummary?: string;
  hiddenItems: Set<HomeItemId>;
  hasWallpaper?: boolean;
}

export function LearnPracticeHub({
  todayTotalCount,
  todayUnreviewedCount,
  dueCount,
  totalCount,
  placementSummary,
  hiddenItems,
  hasWallpaper = false,
}: LearnPracticeHubProps) {
  const [activeTab, setActiveTab] = useState<LearnHubTabId>("start");
  const nirPass = useNirPass();

  const todayBadge =
    todayUnreviewedCount > 0
      ? todayUnreviewedCount
      : todayTotalCount > 0
        ? todayTotalCount
        : undefined;

  const tabsData: Record<LearnHubTabId, HubItemDef[]> = {
    start: [
      {
        id: "nir-pass",
        to: "/nir-pass",
        title: "نير باس المجاني · 30 محطة",
        sub:
          nirPass.claimableCount > 0
            ? `${nirPass.claimableCount} جائزة جاهزة للاستلام الآن`
            : nirPass.claimableMissionsCount > 0
              ? `${nirPass.claimableMissionsCount} مهمة مكتملة (+${nirPass.claimableMissionsPoints} نقطة)`
              : `المحطة ${nirPass.currentTier}/30 · مهام يومية وأسبوعية (25 يوماً)`,
        icon: Crown,
        tone: "gold",
        badge:
          nirPass.claimableCount + nirPass.claimableMissionsCount > 0
            ? nirPass.claimableCount + nirPass.claimableMissionsCount
            : undefined,
      },
      {
        id: "events",
        to: "/events",
        title: "الأحداث والفعاليات اليومية",
        sub: "مهام أسبوعية وشهرية وتعاونية بجوائز وتصاميم نا وني",
        icon: Trophy,
        tone: "gold",
      },
      {
        id: "level_zero",
        homeItemId: "level_zero",
        to: "/level-zero",
        title: "المستوى صفر",
        sub: "من أول حرف للمبتدئين",
        icon: Box,
        tone: "mint",
      },
      {
        id: "grammar",
        homeItemId: "grammar",
        to: "/grammar",
        title: "القواعد الشاملة",
        sub: "اللغة واللفظ والكلام (A1 إلى C2)",
        icon: BookMarked,
        tone: "gold",
      },
      {
        id: "tracing",
        homeItemId: "tracing",
        to: "/tracing",
        title: "التدريب على الخط",
        sub: "تتبّع الحروف والكلمات",
        icon: PenTool,
        tone: "coral",
      },
      {
        id: "spelling",
        homeItemId: "spelling",
        to: "/spelling",
        title: "التدريب على الإملاء",
        sub: "إملاء فوري بالكيبورد واليد",
        icon: AlignRight,
        tone: "indigo",
      },
      {
        id: "guide",
        homeItemId: "guide",
        to: "/guide",
        title: "دلّيني",
        sub: "دليل التائهين بخطوة خطوة",
        icon: MapIcon,
        tone: "mint",
      },
      {
        id: "words",
        homeItemId: "words",
        to: "/words",
        title: "القاموس الشامل",
        sub: "أكثر من 25,000 كلمة بالنطق والأمثلة",
        icon: BookOpen,
        tone: "sky",
      },
      {
        id: "sentences",
        homeItemId: "sentences",
        to: "/sentences",
        title: "مكتبة الجمل",
        sub: "15,000 جملة منطوقة بكل المستويات",
        icon: MessageSquare,
        tone: "emerald",
      },
      {
        id: "translate",
        homeItemId: "translate",
        to: "/translate",
        title: "المترجم الشامل",
        sub: "صور، ملفات PDF، فيديو ونصوص",
        icon: Languages,
        tone: "sky",
      },
      {
        id: "vision_vocab",
        homeItemId: "vision_vocab",
        to: "/vision-vocab",
        title: "عدسة الكاميرا والمفردات",
        sub: "صوّر أي غرض واستخرج كلماته وجمله فوراً",
        icon: Camera,
        tone: "rose",
      },
    ],
    read_listen: [
      {
        id: "stories",
        homeItemId: "stories",
        to: "/stories",
        title: "القصص والروايات",
        sub: "اقرأ واستمع مع المعنى الفوري",
        icon: BookOpen,
        tone: "gold",
      },
      {
        id: "illustrated_stories",
        homeItemId: "illustrated_stories",
        to: "/illustrated-stories",
        title: "القصص المصوّرة",
        sub: "180 قصة لطيفة بمستويات صفر و A1 و A2",
        icon: ImageIcon,
        tone: "coral",
      },
      {
        id: "listening",
        homeItemId: "listening",
        to: "/listening",
        title: "إستماع",
        sub: "50 مقطع محادثة يومية واضحة",
        icon: Volume2,
        tone: "mint",
      },
      {
        id: "podcasts",
        homeItemId: "podcasts",
        to: "/podcasts",
        title: "البودكاست الصوتي",
        sub: "180 حلقة صوتية متدرّجة (A1 إلى C2)",
        icon: Radio,
        tone: "indigo",
      },
      {
        id: "cartoons",
        homeItemId: "cartoons",
        to: "/cartoons",
        title: "المقاطع الكرتونية",
        sub: "كرتونات عالمية 3–5 دقائق · كل دقيقة مشهد",
        icon: Film,
        tone: "rose",
      },
      {
        id: "ai_coach",
        homeItemId: "ai_coach",
        to: "/ai-coach",
        title: "المعلم الذكي للقراءة",
        sub: "قراءة صوتية وتصحيح نطق مباشر",
        icon: Sparkles,
        tone: "emerald",
      },
      {
        id: "ni_na_call",
        homeItemId: "ni_na_call",
        to: "/ni-na-call",
        title: "حوار مع Ni, NA",
        sub: "مكالمة تعليمية أو ونسة صوتية حرة",
        icon: Headphones,
        tone: "sky",
      },
    ],
    practice: [
      {
        id: "review_today",
        homeItemId: "review_today",
        to: "/review?mode=today",
        title: "مراجعة ما درسته اليوم",
        sub:
          todayTotalCount > 0
            ? todayUnreviewedCount > 0
              ? `${todayUnreviewedCount} بانتظار المراجعة الآن`
              : `راجعت ${todayTotalCount} عنصراً اليوم`
            : "كلمات وجمل دروسك اليوم",
        icon: CalendarCheck,
        tone: "mint",
        badge: todayBadge,
      },
      {
        id: "review_hard",
        homeItemId: "review_hard",
        to: "/review",
        title: "مراجعة الكلمات الصعبة",
        sub:
          dueCount > 0
            ? `${dueCount} كلمة مستحقة للمراجعة`
            : totalCount > 0
              ? `${totalCount} كلمة محفوظة للمراجعة`
              : "أخطاء الدروس والكلمات الصعبة",
        icon: Star,
        tone: "gold",
        badge: dueCount > 0 ? dueCount : undefined,
      },
      {
        id: "placement",
        homeItemId: "placement",
        to: "/placement",
        title: "اختبار تحديد المستوى",
        sub: placementSummary || "حدّد مستواك بدقة من A1 إلى C2",
        icon: Compass,
        tone: "emerald",
      },
      {
        id: "verbs-lab",
        to: "/verbs-lab",
        title: "مختبر الأفعال والأزمنة",
        sub: "الأفعال الشاذة وأزمنة وتصريف كل لغة",
        icon: Flame,
        tone: "coral",
      },
      {
        id: "survival",
        to: "/survival",
        title: "جمل مهمة يومية",
        sub: "1,000 جملة أساسية بلغة تعلّمك",
        icon: MessageSquare,
        tone: "sky",
      },
      {
        id: "confusables",
        to: "/confusables",
        title: "المتشابهات والفروقات",
        sub: "أدق الفروقات في المعنى والنطق والإملاء",
        icon: GitCompare,
        tone: "indigo",
      },
      {
        id: "dictation",
        to: "/dictation",
        title: "إملاء الجمل السريع",
        sub: "استماع وكتابة أو ترتيب 1,000 جملة",
        icon: Keyboard,
        tone: "indigo",
      },
      {
        id: "places",
        to: "/places",
        title: "مفردات الأماكن",
        sub: "+12,900 مفردة و 6,000 جملة في 20 مكاناً",
        icon: MapPin,
        tone: "mint",
      },
      {
        id: "roleplay",
        to: "/roleplay",
        title: "مواقف المحادثة ومقابلات العمل",
        sub: "30 موقفاً تفاعلياً و 256 سؤال مقابلة",
        icon: MessagesSquare,
        tone: "rose",
      },
      {
        id: "idioms",
        to: "/idioms",
        title: "التعابير الاصطلاحية ولغة الشارع",
        sub: "+440 تعبيراً عامياً واصطلاحياً لكل اللغات",
        icon: Sparkles,
        tone: "gold",
      },
      {
        id: "sentence-builder",
        to: "/sentence-builder",
        title: "مصنع الجمل وأدوات الربط",
        sub: "1,800 جملة في 6 مستويات حسب القواعد",
        icon: Wrench,
        tone: "emerald",
      },
    ],
    tracks: [
      {
        id: "school",
        homeItemId: "school",
        to: "/school",
        title: "المناهج الدراسية العربية",
        sub: "22 دولة عربية · كل الصفوف واللغات",
        icon: GraduationCap,
        tone: "gold",
      },
      {
        id: "specialties",
        to: "/specialties",
        title: "التخصصات المهنية والأكاديمية",
        sub: "أكثر من 250 تخصصاً طبياً وهندسياً ومهنياً",
        icon: Stethoscope,
        tone: "sky",
      },
      {
        id: "oxford-path",
        to: "/oxford-path",
        title: "مسار أوكسفورد 5000",
        sub: "أهم 5,000 كلمة أكاديمية متدرّجة (A1–C2)",
        icon: BookMarked,
        tone: "mint",
      },
      {
        id: "anatomy",
        homeItemId: "anatomy",
        to: "/anatomy",
        title: "التشريح ثلاثي الأبعاد",
        sub: "العظام والعضلات والأعصاب بتقنية 3D",
        icon: Bone,
        tone: "indigo",
      },
      {
        id: "sign_language",
        homeItemId: "sign_language",
        to: "/sign-language",
        title: "لغة الإشارة الشاملة",
        sub: "الأبجدية، الإشارات اليومية، والترجمة الفورية",
        icon: Hand,
        tone: "mint",
      },
      {
        id: "kids",
        homeItemId: "kids",
        to: "/kids",
        title: "علّم طفلك",
        sub: "حروف وكلمات وقصص تفاعلية للأطفال",
        icon: Smile,
        tone: "coral",
      },
      {
        id: "notebook",
        to: "/notebook",
        title: "دفتر كلماتي المحفوظة",
        sub: "كلماتك من القصص وملاحظاتك والبطاقات",
        icon: BookmarkCheck,
        tone: "emerald",
      },
    ],
  };

  const [expanded, setExpanded] = useState(false);

  const visibleList = tabsData[activeTab].filter(
    (item) => !item.homeItemId || !hiddenItems.has(item.homeItemId),
  );
  const DEFAULT_LIMIT = 4;
  const hasMore = visibleList.length > DEFAULT_LIMIT;
  const shownList = expanded ? visibleList : visibleList.slice(0, DEFAULT_LIMIT);
  const hiddenCount = visibleList.length - DEFAULT_LIMIT;

  return (
    <section
      aria-label="تمرّن وتعلّم"
      className={cn(
        "mt-5",
        hasWallpaper && "rounded-2xl bg-background/84 p-3.5 backdrop-blur-md",
      )}
    >
      {/* Clean Compact Section Header */}
      <div className="mb-2.5 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-[19px] font-extrabold leading-tight tracking-tight text-foreground sm:text-[20px]">
          تمرّن وتعلّم
        </h2>
        <span className="text-[11.5px] text-muted-foreground tabular-nums">
          {visibleList.length} أقسام
        </span>
      </div>

      {/* Slim Segmented Tab Switcher */}
      <div
        role="tablist"
        aria-label="تصنيفات التعلم والتدريب"
        className="grid grid-cols-4 gap-1 rounded-[15px] p-1"
        style={{ backgroundColor: "var(--seg-track)" }}
      >
        {HUB_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveTab(tab.id);
                setExpanded(false);
              }}
              className={cn(
                "min-h-[38px] rounded-[11px] px-1.5 py-1.5 text-center text-[12px] transition-all duration-150 whitespace-nowrap sm:text-[13px]",
                isActive ? "font-bold shadow-xs" : "font-medium hover:opacity-90",
              )}
              style={
                isActive
                  ? {
                      backgroundColor: "var(--seg-active-bg)",
                      color: "var(--seg-active-fg)",
                    }
                  : {
                      color: "var(--seg-muted-fg)",
                    }
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Compact, Sleek Hairline-Divided Feature List */}
      <div role="tabpanel" className="mt-1">
        {shownList.map((item, idx) => {
          const Icon = item.icon;
          const jewel = JEWEL_STYLES[item.tone];
          const showBorder = idx < shownList.length - 1 || hasMore;
          return (
            <Link
              key={item.id}
              to={item.to}
              onMouseEnter={() => prefetchRoute(item.to)}
              onTouchStart={() => prefetchRoute(item.to)}
              onFocus={() => prefetchRoute(item.to)}
              className={cn(
                "group flex min-h-[54px] items-center gap-3 px-1 py-2.5 text-start transition-colors duration-150 hover:bg-foreground/[0.025] active:bg-foreground/[0.05]",
                showBorder && "border-b",
              )}
              style={showBorder ? { borderColor: "var(--list-divider)" } : undefined}
            >
              {/* Compact 38x38 Jewel-Tinted Rounded Square Icon Tile */}
              <span
                className="grid size-9.5 shrink-0 place-items-center rounded-[12px] transition-transform duration-150 group-hover:scale-[1.04] group-active:scale-95"
                style={{
                  backgroundColor: jewel.bg,
                  color: jewel.color,
                }}
              >
                <Icon className="size-[18px]" strokeWidth={1.85} />
              </span>

              {/* Crisp Compact Stacked Typography */}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-bold leading-snug text-foreground">
                  {item.title}
                </span>
                <span className="mt-0.5 block truncate text-[11.5px] font-normal leading-snug text-muted-foreground">
                  {item.sub}
                </span>
              </span>

              {/* Quiet Tabular Counter ONLY when item has live pending count */}
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className="shrink-0 font-display text-[12px] font-bold tabular-nums"
                  style={{ color: jewel.color }}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="flex min-h-[40px] w-full items-center justify-center gap-1.5 py-2 text-[12px] font-semibold text-primary transition hover:opacity-85 active:opacity-70"
          >
            <span>
              {expanded ? "عرض أقل" : `عرض المزيد من الأقسام (+${hiddenCount})`}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}

