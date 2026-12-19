import { BookOpen, FileText, Home, Map as MapIcon, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCustomization } from "../lib/customization";
import { prefetchRoute } from "../lib/routePrefetch";
import { cn } from "../lib/utils";

type NavKind = "home" | "stories" | "path" | "vocab" | "account";

const NAV_ITEMS: Array<{
  id: NavKind;
  to: string;
  label: string;
  match: (p: string) => boolean;
}> = [
  { id: "home", to: "/", label: "الرئيسية", match: (p) => p === "/" },
  {
    id: "stories",
    to: "/stories",
    label: "القصص",
    match: (p) => p.startsWith("/stories") || p.startsWith("/illustrated-stories"),
  },
  {
    id: "path",
    to: "/learn",
    label: "المسار",
    match: (p) =>
      p === "/learn" ||
      p === "/learn/" ||
      p.startsWith("/oxford-path") ||
      p.startsWith("/sign-language"),
  },
  { id: "vocab", to: "/words", label: "المفردات", match: (p) => p.startsWith("/words") },
  { id: "account", to: "/settings", label: "الإعدادات", match: (p) => p.startsWith("/settings") },
];

export const hasBottomNav = (pathname: string) =>
  !pathname.startsWith("/lesson") &&
  !pathname.startsWith("/oxford/lesson/") &&
  !pathname.startsWith("/oxford/review/") &&
  !pathname.startsWith("/oxford/story/") &&
  !pathname.startsWith("/sign-language/lesson/") &&
  !pathname.startsWith("/level-zero/lesson/") &&
  !pathname.startsWith("/story/") &&
  !pathname.startsWith("/illustrated-stories/") &&
  !pathname.startsWith("/path-story/") &&
  !pathname.startsWith("/stories/write") &&
  !pathname.startsWith("/stories/community/") &&
  !pathname.startsWith("/listening") &&
  !pathname.startsWith("/podcasts/") &&
  !pathname.startsWith("/cartoons") &&
  !pathname.startsWith("/cartoon/") &&
  !pathname.startsWith("/real-cartoon/") &&
  !pathname.startsWith("/school/lesson/") &&
  !pathname.startsWith("/ai-coach") &&
  !pathname.startsWith("/ni-na-call") &&
  !pathname.startsWith("/placement") &&
  !pathname.startsWith("/anatomy") &&
  !pathname.startsWith("/kids") &&
  !/^\/(medical|specialties)\/[^/]+\/lesson/.test(pathname);

function NavIcon({ kind, active }: { kind: NavKind; active: boolean }) {
  const strokeWidth = active ? 2.2 : 1.75;
  switch (kind) {
    case "home":
      return <Home className="size-[19px]" strokeWidth={strokeWidth} aria-hidden="true" />;
    case "stories":
      return <BookOpen className="size-[19px]" strokeWidth={strokeWidth} aria-hidden="true" />;
    case "path":
      return <MapIcon className="size-[19px]" strokeWidth={strokeWidth} aria-hidden="true" />;
    case "vocab":
      return <FileText className="size-[19px]" strokeWidth={strokeWidth} aria-hidden="true" />;
    case "account":
      return <Settings className="size-[19px]" strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}

export function BottomNav() {
  const { pathname } = useLocation();
  const { customization } = useCustomization();
  if (!hasBottomNav(pathname)) return null;

  const designId = customization.homeLayout.designId;

  // 0. NOVA HORIZON (Deep midnight-navy dock with crisp white active highlight)
  if (designId === "nova") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0A101F]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl shadow-[0_-10px_28px_-14px_rgba(0,0,0,0.85)]"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-5 px-2 py-1.5">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl py-1 text-[10.5px] transition-all duration-150 active:scale-95",
                    active
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-7 place-items-center rounded-lg transition-all duration-150 group-active:scale-90",
                      active ? "bg-white text-[#080D1A] shadow-[0_2px_10px_rgba(255,255,255,0.22)]" : "",
                    )}
                  >
                    <NavIcon kind={id} active={active} />
                  </span>
                  <span className={cn("leading-none", active ? "font-extrabold text-white" : "font-medium")}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  // A. RAYCAST PRO (Smoky obsidian command dock with coral glowing accent bar)
  if (designId === "raycast") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-3 bottom-[calc(0.55rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-2xl border border-border backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_40px_-14px_rgba(0,0,0,0.9)]"
      >
        <ul className="grid grid-cols-5 px-1.5 py-1">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl py-1 text-[10.5px] transition-all duration-150 active:scale-95",
                    active
                      ? "bg-primary/14 text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-[2px] w-7 rounded-full bg-primary shadow-[0_2px_8px_rgba(255,99,99,0.65)]"
                    />
                  )}
                  <span className="transition-transform duration-150 group-active:scale-90">
                    <NavIcon kind={id} active={active} />
                  </span>
                  <span className={cn("leading-none", active ? "font-bold text-primary" : "font-medium")}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  // B. STRIPE PRECISION (Crisp white architectural dock with indigo active underline)
  if (designId === "stripe") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-0 bottom-0 z-40 border-t border-border pb-[env(safe-area-inset-bottom)] backdrop-blur-xl shadow-[0_-4px_20px_-10px_rgba(10,37,64,0.08)]"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-5 px-2 py-1">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl py-1 text-[10.5px] transition-all duration-150 active:scale-95",
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 h-[2.5px] w-7 rounded-full bg-primary"
                    />
                  )}
                  <span className="transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-90">
                    <NavIcon kind={id} active={active} />
                  </span>
                  <span className={cn("leading-none", active ? "font-bold" : "font-medium")}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  // 1. CUPERTINO (Apple frosted floating glass dock)
  if (designId === "cupertino") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-3 bottom-[calc(0.55rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-[26px] border border-border/90 backdrop-blur-2xl shadow-[0_12px_32px_-12px_rgba(0,0,0,0.2)]"
      >
        <ul className="grid grid-cols-5 px-1.5 py-1">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[20px] py-1 text-[10.5px] transition-all duration-150",
                    active
                      ? "bg-primary/12 text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <NavIcon kind={id} active={active} />
                  <span className={cn("leading-none", active ? "font-semibold" : "font-medium")}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  // 2. DUOLINGO (Chunky tactile framed active tab)
  if (designId === "duolingo") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-0 bottom-0 z-40 border-t-2 border-border pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-5 gap-1 px-2.5 py-1.5">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-2xl border-2 py-1 text-[10.5px] transition-all duration-150 active:scale-95",
                    active
                      ? "border-primary bg-primary/12 text-primary"
                      : "border-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )}
                >
                  <NavIcon kind={id} active={active} />
                  <span className={cn("leading-none", active ? "font-extrabold" : "font-bold")}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  // 3. LINEAR (Floating dark precision command dock with hairline top indicator)
  if (designId === "linear") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-3 bottom-[calc(0.55rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-2xl border border-border backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_40px_-14px_rgba(0,0,0,0.85)]"
      >
        <ul className="grid grid-cols-5 px-2 py-1">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl py-1 text-[10.5px] transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0.5 h-[2px] w-6 rounded-full bg-primary"
                    />
                  )}
                  <NavIcon kind={id} active={active} />
                  <span className={cn("leading-none", active ? "font-semibold" : "font-medium")}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  // 4. NOTION (Flat archival paper bar with quiet editorial underline)
  if (designId === "notion") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-0 bottom-0 z-40 border-t border-border pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-5 px-2">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative flex min-h-[52px] flex-col items-center justify-center gap-1 py-1.5 text-[11px] transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-[2px] w-9 bg-foreground"
                    />
                  )}
                  <NavIcon kind={id} active={active} />
                  <span className={cn("leading-none", active ? "font-bold" : "font-medium")}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  // 5. SPOTIFY (Sleek dark studio audio dock — unboxed crisp icon & label)
  if (designId === "spotify") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-0 bottom-0 z-40 border-t border-border/60 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-5 px-2 py-1">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex min-h-[50px] flex-col items-center justify-center gap-1 py-1 text-[10.5px] transition-colors",
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <NavIcon kind={id} active={active} />
                  <span
                    className={cn(
                      "leading-none",
                      active ? "font-bold text-foreground" : "font-medium",
                    )}
                  >
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  // 6. AIRBNB (Clean gallery white bar with crisp Coral active tint)
  if (designId === "airbnb") {
    return (
      <nav
        aria-label="التنقل الرئيسي"
        className="navbar fixed inset-x-0 bottom-0 z-40 border-t border-border pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-5 px-2 py-1">
          {NAV_ITEMS.map(({ id, to, label, match }) => {
            const active = match(pathname);
            return (
              <li key={to}>
                <Link
                  to={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex min-h-[50px] flex-col items-center justify-center gap-1 py-1 text-[10.5px] transition-colors",
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <NavIcon kind={id} active={active} />
                  <span className={cn("leading-none", active ? "font-bold" : "font-medium")}>
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="fixed inset-x-0 bottom-0 z-40 rounded-t-[26px] border-t-[1.5px] border-foreground bg-[#1D1C2B] pb-[env(safe-area-inset-bottom)] text-white"
    >
      <ul className="mx-auto grid max-w-3xl grid-cols-5 gap-1 px-2.5 py-2">
        {NAV_ITEMS.map(({ id, to, label, match }) => {
          const active = match(pathname);
          return (
            <li key={to}>
              <Link
                to={to}
                onMouseEnter={() => prefetchRoute(to)}
                onTouchStart={() => prefetchRoute(to)}
                onFocus={() => prefetchRoute(to)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[18px] py-1 text-[10.5px] transition-all duration-150 active:scale-95",
                  active
                    ? "bg-[#F7B986] text-[#1D1C2B]"
                    : "text-white/65 hover:text-white",
                )}
              >
                <span className="transition-transform duration-150 group-active:scale-90">
                  <NavIcon kind={id} active={active} />
                </span>
                <span className={cn("leading-none tracking-tight", active ? "font-extrabold" : "font-medium")}>
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
