import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Bone,
  Camera,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Headphones,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";
import { NiRobot } from "./NiRobot";
import { usePrefs } from "../lib/prefs";
import { prefetchRoute } from "../lib/routePrefetch";
import { cn } from "../lib/utils";

interface SpotlightSlide {
  id: string;
  to: string;
  kicker: string;
  title: string;
  desc: string;
  cta: string;
  accent: string;
  accentSoft: string;
  glow: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  useDuoArt?: boolean;
}

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    id: "ni-na-call",
    to: "/ni-na-call",
    kicker: "الأكثر تفاعلاً · محادثة صوتية",
    title: "مكالمة مباشرة مع Ni و NA",
    desc: "تكلّم بصوتك بحرية وتدرّب على النطق والرد السريع مع رفيقيك الأذكياء.",
    cta: "ابدأ المكالمة",
    accent: "#2DD4BF",
    accentSoft: "rgba(45, 212, 191, 0.14)",
    glow: "radial-gradient(circle at 12% 30%, rgba(45,212,191,0.22), rgba(244,114,182,0.12) 48%, transparent 74%)",
    icon: Headphones,
    useDuoArt: true,
  },
  {
    id: "anatomy-3d",
    to: "/anatomy",
    kicker: "تعلّم بصري ثلاثي الأبعاد",
    title: "التشريح الطبي التفاعلي 3D",
    desc: "استكشف العظام والعضلات والأعصاب بتدوير حي ونطق طبي فوري.",
    cta: "افتح المختبر",
    accent: "#818CF8",
    accentSoft: "rgba(129, 140, 248, 0.16)",
    glow: "radial-gradient(circle at 12% 30%, rgba(129,140,248,0.24), transparent 70%)",
    icon: Bone,
  },
  {
    id: "arab-school",
    to: "/school",
    kicker: "22 دولة عربية · جميع الصفوف",
    title: "المناهج الدراسية العربية",
    desc: "منهج بلدك وصفّك الدراسي مرتّب بالدروس والمفردات والتمارين.",
    cta: "اختر منهجك",
    accent: "#EAB308",
    accentSoft: "rgba(234, 179, 8, 0.15)",
    glow: "radial-gradient(circle at 12% 30%, rgba(234,179,8,0.20), transparent 70%)",
    icon: GraduationCap,
  },
  {
    id: "specialties-250",
    to: "/specialties",
    kicker: "أكثر من 250 تخصصاً",
    title: "التخصصات المهنية والأكاديمية",
    desc: "مصطلحات الطب، الهندسة، التقنية، والأعمال بدروس مركّزة لكل مجال.",
    cta: "تصفّح التخصصات",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.16)",
    glow: "radial-gradient(circle at 12% 30%, rgba(56,189,248,0.22), transparent 70%)",
    icon: Stethoscope,
  },
  {
    id: "vision-vocab",
    to: "/vision-vocab",
    kicker: "ذكاء بصري فوري",
    title: "عدسة الكاميرا والمفردات",
    desc: "صوّر أي غرض أمامك واستخرج كلماته وجمله ونطقه الصحيح بثوانٍ.",
    cta: "جرّب العدسة",
    accent: "#FB7185",
    accentSoft: "rgba(251, 113, 133, 0.16)",
    glow: "radial-gradient(circle at 12% 30%, rgba(251,113,133,0.22), transparent 70%)",
    icon: Camera,
  },
];

/**
 * Interactive auto-flipping Spotlight Card showcasing the 5 flagship features
 * directly beneath "تمرّن وتعلّم". Supports auto-advance, manual arrows,
 * swipe gestures, and minimalist progress segment selection.
 */
export function FeaturedSpotlightCard({ className }: { className?: string }) {
  const [prefs] = usePrefs();
  const isEnglish = prefs.active === "en" || prefs.active === "en-gb";
  const slides = isEnglish
    ? SPOTLIGHT_SLIDES
    : SPOTLIGHT_SLIDES.filter((s) => s.id !== "arab-school");

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const count = slides.length;
  const safeIndex = index % count;
  const active = slides[safeIndex];
  const Icon = active.icon;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 4800);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const goNext = () => setIndex((prev) => (prev + 1) % count);
  const goPrev = () => setIndex((prev) => (prev - 1 + count) % count);

  return (
    <section
      aria-label="أقوى مميزات التطبيق"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartXRef.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        if (startX !== null && endX !== null) {
          const diff = endX - startX;
          if (Math.abs(diff) > 36) {
            if (diff > 0) goPrev();
            else goNext();
          }
        }
        touchStartXRef.current = null;
        window.setTimeout(() => setPaused(false), 2500);
      }}
      className={cn("mt-5", className)}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="font-display text-[15px] font-bold text-foreground">
          أقوى مميزات التطبيق
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={goPrev}
            aria-label="الميزة السابقة"
            className="grid size-7 place-items-center rounded-lg border border-border/75 bg-secondary/50 text-muted-foreground transition hover:text-foreground active:scale-95"
          >
            <ChevronRight className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="الميزة التالية"
            className="grid size-7 place-items-center rounded-lg border border-border/75 bg-secondary/50 text-muted-foreground transition hover:text-foreground active:scale-95"
          >
            <ChevronLeft className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Main Rotating Spotlight Card */}
      <div
        className="surface relative overflow-hidden rounded-[22px] border border-border/80 transition-all duration-300"
        style={{ backgroundImage: active.glow }}
      >
        <Link
          key={active.id}
          to={active.to}
          onMouseEnter={() => prefetchRoute(active.to)}
          onTouchStart={() => prefetchRoute(active.to)}
          className="group flex items-center justify-between gap-3.5 p-4 text-right animate-rise sm:p-4.5"
        >
          {/* Copy Column */}
          <div className="min-w-0 flex-1">
            <p
              className="truncate text-[11px] font-semibold"
              style={{ color: active.accent }}
            >
              {active.kicker}
            </p>
            <h3 className="font-display mt-1 truncate text-[16.5px] font-extrabold leading-snug text-foreground sm:text-[17.5px]">
              {active.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
              {active.desc}
            </p>

            <span
              className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-bold transition-transform duration-150 group-hover:-translate-x-0.5"
              style={{ color: active.accent }}
            >
              <span>{active.cta}</span>
              <ArrowLeft className="size-3.5" />
            </span>
          </div>

          {/* Right Visual Anchor (Live sculpted Ni & Na for Call slide, crisp jewel tile for others) */}
          {active.useDuoArt ? (
            <div className="relative flex h-[78px] w-[90px] shrink-0 items-center justify-center rounded-2xl border border-white/[0.07] bg-background/35 px-1">
              <div className="-ml-2.5 translate-y-0.5">
                <NiRobot character="ni" mood="wave" size={44} />
              </div>
              <div className="-mr-2.5 translate-y-1">
                <NiRobot character="na" mood="happy" size={44} />
              </div>
            </div>
          ) : (
            <div
              className="grid size-[68px] shrink-0 place-items-center rounded-[18px] border border-white/[0.07] transition-transform duration-200 group-hover:scale-[1.04]"
              style={{
                backgroundColor: active.accentSoft,
                color: active.accent,
              }}
            >
              <Icon className="size-8" strokeWidth={1.75} />
            </div>
          )}
        </Link>

        {/* Minimalist Interactive Segment Progress Bars */}
        <div
          role="tablist"
          aria-label="التبديل بين أقوى مميزات التطبيق"
          className="flex items-center gap-1.5 border-t border-border/50 px-4 py-2.5"
        >
          {slides.map((s, idx) => {
            const isCurr = idx === safeIndex;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isCurr}
                aria-label={s.title}
                onClick={() => setIndex(idx)}
                className="group flex h-4 flex-1 items-center"
              >
                <span
                  className={cn(
                    "block h-[3.5px] w-full rounded-full transition-all duration-300",
                    isCurr ? "opacity-100" : "bg-foreground/15 opacity-60 group-hover:opacity-90",
                  )}
                  style={isCurr ? { backgroundColor: active.accent } : undefined}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
