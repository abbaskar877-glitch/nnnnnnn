import React, { useEffect, useRef, useState } from "react";
import {
  Eye,
  EyeOff,
  LoaderCircle,
  Lock,
  Mail,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { NiRobot } from "./NiRobot";
import { useAuth } from "../lib/auth";
import { syncCloudProgressNow } from "../lib/cloudSync";
import type { NiMood } from "../lib/niCompanion";
import { cn } from "../lib/utils";

type EmailTabMode = "signin" | "signup";

interface RoamerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  turnY: number;
  targetTurnY: number;
  scale: number;
  pauseUntil: number;
  stuntUntil: number;
  stuntKind: "none" | "spin" | "hop" | "dance";
  lookX: number;
  lookY: number;
}

const EMAIL_FORMAT_RE = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,24}$/i;
const BLOCKED_FAKE_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "test.org",
  "fake.com",
  "invalid.com",
  "localhost",
  "mailinator.com",
  "tempmail.com",
  "yopmail.com",
  "123.com",
  "abc.com",
  "aaa.com",
  "asdf.com",
]);

function validateRealEmailClient(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  if (!email || !EMAIL_FORMAT_RE.test(email)) {
    return "يرجى إدخال بريد إلكتروني حقيقي وصحيح (مثل name@gmail.com).";
  }
  const [localPart, domain = ""] = email.split("@");
  if (!localPart || localPart.length < 2) {
    return "يرجى إدخال بريد إلكتروني صحيح.";
  }
  if (
    BLOCKED_FAKE_DOMAINS.has(domain) ||
    domain.endsWith(".test") ||
    domain.endsWith(".invalid") ||
    domain.endsWith(".local") ||
    domain.includes("..")
  ) {
    return "لا يُسمح ببريد إلكتروني وهمي، يرجى استخدام بريدك الحقيقي.";
  }
  return null;
}

function pickPerimeterWaypoint(
  vw: number,
  vh: number,
  sideBias: "left" | "right" | "any",
): { x: number; y: number } {
  const pad = 42;
  const isCompact = vw < 760;

  if (isCompact) {
    // On mobile/narrow viewports, roam freely across top banner sky & bottom edge without covering inputs
    const zones = [
      { x: pad + Math.random() * Math.max(80, vw - pad * 2), y: 42 + Math.random() * 58 },
      { x: pad + Math.random() * Math.max(80, vw - pad * 2), y: Math.max(120, vh - 58 - Math.random() * 28) },
      { x: sideBias === "left" ? 32 : vw - 32, y: 120 + Math.random() * Math.max(80, vh - 240) },
    ];
    return zones[Math.floor(Math.random() * zones.length)];
  }

  // On desktop/tablet, roam across left wing, right wing, top corridor, and bottom corridor around the center card
  const cardHalfW = 248;
  const centerX = vw / 2;
  const leftMax = Math.max(pad + 20, centerX - cardHalfW - 44);
  const rightMin = Math.min(vw - pad - 20, centerX + cardHalfW + 44);

  const slots: Array<{ x: number; y: number }> = [];
  if (sideBias !== "right" && leftMax > pad + 10) {
    slots.push({
      x: pad + Math.random() * (leftMax - pad),
      y: 78 + Math.random() * Math.max(120, vh - 170),
    });
  }
  if (sideBias !== "left" && vw - pad > rightMin + 10) {
    slots.push({
      x: rightMin + Math.random() * (vw - pad - rightMin),
      y: 78 + Math.random() * Math.max(120, vh - 170),
    });
  }
  // Top sky corridor above the card
  slots.push({
    x: pad + Math.random() * Math.max(120, vw - pad * 2),
    y: 44 + Math.random() * 54,
  });
  // Bottom corridor
  slots.push({
    x: pad + Math.random() * Math.max(120, vw - pad * 2),
    y: Math.max(120, vh - 68 - Math.random() * 34),
  });

  return slots[Math.floor(Math.random() * slots.length)];
}

/**
 * Mandatory flagship Sign-In & Sign-Up experience.
 * - Real verified Email + Password authentication (NO verification code, NO fake accounts) + Google Sign-In.
 * - Live 3D volumetric Ni & Na roaming freely around the entire page with smooth walking, turns, hops, dances,
 *   and expressive reactions to form focus — strictly ZERO text on characters and never blocking inputs.
 */
export function MandatoryAuthScreen() {
  const { signInWithGoogle, signInWithEmailPassword, signUpWithEmailPassword } = useAuth();

  const [tab, setTab] = useState<EmailTabMode>("signin");
  const [busyGoogle, setBusyGoogle] = useState(false);
  const [busyEmail, setBusyEmail] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Expressive moods (zero text on characters)
  const [niMood, setNiMood] = useState<NiMood>("wave");
  const [naMood, setNaMood] = useState<NiMood>("dance");
  const moodOverrideRef = useRef<boolean>(false);

  const niWrapRef = useRef<HTMLDivElement | null>(null);
  const naWrapRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const stuntTriggerRef = useRef<((who: "ni" | "na") => void) | null>(null);

  // Full-viewport 60fps roaming physics for Ni & Na
  useEffect(() => {
    let rafId = 0;
    const initW = typeof window !== "undefined" ? window.innerWidth : 420;
    const initH = typeof window !== "undefined" ? window.innerHeight : 780;

    const ni: RoamerState = {
      x: Math.max(54, initW * 0.16),
      y: initW < 760 ? 64 : initH * 0.34,
      vx: 0,
      vy: 0,
      targetX: Math.max(64, initW * 0.22),
      targetY: initW < 760 ? 70 : initH * 0.56,
      turnY: 18,
      targetTurnY: 18,
      scale: 1,
      pauseUntil: performance.now() + 1800,
      stuntUntil: 0,
      stuntKind: "none",
      lookX: 0.2,
      lookY: 0,
    };

    const na: RoamerState = {
      x: Math.min(initW - 54, initW * 0.84),
      y: initW < 760 ? 68 : initH * 0.44,
      vx: 0,
      vy: 0,
      targetX: Math.min(initW - 64, initW * 0.78),
      targetY: initW < 760 ? 72 : initH * 0.26,
      turnY: -18,
      targetTurnY: -18,
      scale: 1,
      pauseUntil: performance.now() + 2400,
      stuntUntil: 0,
      stuntKind: "none",
      lookX: -0.2,
      lookY: 0,
    };

    stuntTriggerRef.current = (who: "ni" | "na") => {
      const now = performance.now();
      const r = who === "ni" ? ni : na;
      r.stuntKind = Math.random() > 0.45 ? "spin" : "hop";
      r.stuntUntil = now + 1350;
      r.pauseUntil = now + 1450;
      if (who === "ni") {
        setNiMood("celebrate");
        window.setTimeout(() => {
          if (!moodOverrideRef.current) setNiMood("walk");
        }, 1400);
      } else {
        setNaMood("dance");
        window.setTimeout(() => {
          if (!moodOverrideRef.current) setNaMood("walk");
        }, 1400);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let last = performance.now();
    let lastMoodSync = 0;

    const updateRoamer = (
      r: RoamerState,
      who: "ni" | "na",
      now: number,
      dt: number,
      vw: number,
      vh: number,
      phaseOffset: number,
    ): NiMood | null => {
      const t = now / 1000;
      const dx = r.targetX - r.x;
      const dy = r.targetY - r.y;
      const dist = Math.hypot(dx, dy);

      let desiredMood: NiMood | null = null;

      if (now < r.stuntUntil) {
        if (r.stuntKind === "spin") {
          r.turnY += 420 * dt;
          desiredMood = "spin";
        } else if (r.stuntKind === "hop") {
          r.turnY += Math.sin(t * 9 + phaseOffset) * 140 * dt;
          desiredMood = "jump";
        } else {
          r.turnY = Math.sin(t * 5.2 + phaseOffset) * 34;
          desiredMood = "dance";
        }
      } else if (now < r.pauseUntil) {
        // Playful idle/dance/wave while pausing at a spot
        r.vx *= 0.86;
        r.vy *= 0.86;
        if (pointerRef.current.active) {
          const px = pointerRef.current.x - r.x;
          r.targetTurnY = px >= 0 ? 22 : -22;
        } else {
          r.targetTurnY = Math.sin(t * 1.4 + phaseOffset) * 26;
        }
        r.turnY += (r.targetTurnY - r.turnY) * Math.min(1, dt * 4.5);
        desiredMood = r.stuntKind === "dance" ? "dance" : "wave";
      } else if (dist > 14) {
        // Smooth organic roaming towards next perimeter target
        const speed = vw < 760 ? 78 : 108;
        const desiredVx = (dx / dist) * speed;
        const desiredVy = (dy / dist) * speed;
        r.vx += (desiredVx - r.vx) * Math.min(1, dt * 3.8);
        r.vy += (desiredVy - r.vy) * Math.min(1, dt * 3.8);
        r.x += r.vx * dt;
        r.y += r.vy * dt;

        // 3D volumetric facing angle follows movement direction
        r.targetTurnY = r.vx >= 0 ? 24 : -24;
        r.turnY += (r.targetTurnY - r.turnY) * Math.min(1, dt * 5.2);
        desiredMood = "walk";
      } else {
        // Arrived! Pick a playful pause or dance, then a fresh waypoint
        const roll = Math.random();
        if (roll < 0.34) {
          r.stuntKind = "dance";
          r.stuntUntil = now + 2200;
          r.pauseUntil = now + 2400;
        } else if (roll < 0.56) {
          r.stuntKind = "spin";
          r.stuntUntil = now + 1100;
          r.pauseUntil = now + 1400;
        } else {
          r.stuntKind = "none";
          r.pauseUntil = now + 1600 + Math.random() * 1400;
        }
        const nextWp = pickPerimeterWaypoint(
          vw,
          vh,
          Math.random() < 0.7 ? (who === "ni" ? "left" : "right") : "any",
        );
        r.targetX = nextWp.x;
        r.targetY = nextWp.y;
      }

      // Keep cleanly inside viewport bounds
      const margin = 36;
      r.x = Math.max(margin, Math.min(vw - margin, r.x));
      r.y = Math.max(margin, Math.min(vh - margin, r.y));

      // Gentle 3D depth breathing & bobbing
      const bobY =
        now < r.stuntUntil && r.stuntKind === "hop"
          ? -Math.abs(Math.sin(t * 10 + phaseOffset)) * 24
          : Math.sin(t * 3.2 + phaseOffset) * 5.5;
      const tiltZ = Math.max(-9, Math.min(9, r.vx * 0.065));
      const depthScale = 0.94 + Math.sin(t * 0.9 + phaseOffset) * 0.07;

      const node = who === "ni" ? niWrapRef.current : naWrapRef.current;
      if (node) {
        node.style.transform = `translate3d(${(r.x - 40).toFixed(1)}px, ${(r.y - 40 + bobY).toFixed(1)}px, 0) perspective(820px) rotateY(${r.turnY.toFixed(1)}deg) rotateZ(${tiltZ.toFixed(1)}deg) scale(${depthScale.toFixed(3)})`;
      }

      return desiredMood;
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.004, (now - last) / 1000));
      last = now;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const nextNiMood = updateRoamer(ni, "ni", now, dt, vw, vh, 0);
      const nextNaMood = updateRoamer(na, "na", now, dt, vw, vh, 2.3);

      // Sync React mood expressions periodically without causing 60fps React rerenders
      if (!moodOverrideRef.current && now - lastMoodSync > 420) {
        lastMoodSync = now;
        if (nextNiMood) setNiMood((prev) => (prev === nextNiMood ? prev : nextNiMood));
        if (nextNaMood) setNaMood((prev) => (prev === nextNaMood ? prev : nextNaMood));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const setTemporaryReaction = (mNi: NiMood, mNa: NiMood, ms = 0) => {
    moodOverrideRef.current = true;
    setNiMood(mNi);
    setNaMood(mNa);
    if (ms > 0) {
      window.setTimeout(() => {
        moodOverrideRef.current = false;
      }, ms);
    }
  };

  const releaseReaction = () => {
    moodOverrideRef.current = false;
  };

  const handleGoogleSignIn = async () => {
    if (busyGoogle || busyEmail) return;
    setErrorMsg(null);
    setBusyGoogle(true);
    setTemporaryReaction("think", "think");
    try {
      const err = await signInWithGoogle();
      if (err) {
        setErrorMsg(err);
        setTemporaryReaction("sad", "comfort", 2000);
        toast.error(err);
      } else {
        setTemporaryReaction("celebrate", "celebrate", 2500);
        toast.success("أهلاً بك! تم تسجيل الدخول بحساب Google بنجاح");
      }
    } finally {
      setBusyGoogle(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busyGoogle || busyEmail) return;
    setErrorMsg(null);

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password;

    const emailErr = validateRealEmailClient(cleanEmail);
    if (emailErr) {
      setErrorMsg(emailErr);
      setTemporaryReaction("think", "look", 1800);
      return;
    }

    if (tab === "signup" && cleanName.length < 2) {
      setErrorMsg("يرجى إدخال اسمك الكامل (حرفين على الأقل).");
      setTemporaryReaction("think", "look", 1800);
      return;
    }

    if (cleanPassword.length < 6) {
      setErrorMsg("يجب أن تتكون كلمة المرور من 6 أحرف أو أرقام على الأقل.");
      setTemporaryReaction("think", "shy", 1800);
      return;
    }

    setBusyEmail(true);
    setTemporaryReaction("think", "think");

    try {
      const err =
        tab === "signup"
          ? await signUpWithEmailPassword({
              name: cleanName,
              email: cleanEmail,
              password: cleanPassword,
            })
          : await signInWithEmailPassword({
              email: cleanEmail,
              password: cleanPassword,
            });

      if (err) {
        setErrorMsg(err);
        setTemporaryReaction("sad", "comfort", 2200);
        toast.error(err);
      } else {
        await syncCloudProgressNow("email-password").catch(() => {});
        setTemporaryReaction("celebrate", "celebrate", 2500);
        toast.success(
          tab === "signup"
            ? "تم إنشاء حسابك وتفعيله بنجاح! مرحباً بك في nearfa"
            : "مرحباً بعودتك! تم تسجيل الدخول ومزامنة تقدمك",
        );
      }
    } finally {
      setBusyEmail(false);
    }
  };

  const isBusy = busyGoogle || busyEmail;

  return (
    <div
      dir="rtl"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#070D1D] px-4 py-12 text-[#F4F7FF] selection:bg-[#2DD4BF]/25"
    >
      {/* Layered Celestial Depth Lighting */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-36 left-1/2 h-[440px] w-[660px] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(45,212,191,0.22) 0%, rgba(56,189,248,0.12) 45%, rgba(7,13,29,0) 75%)",
          }}
        />
        <div
          className="absolute -bottom-44 right-1/4 h-[380px] w-[520px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.20) 0%, rgba(14,165,233,0.08) 50%, rgba(7,13,29,0) 75%)",
          }}
        />
      </div>

      {/* Full-Page Live Roaming 3D Volumetric Ni & Na (Strictly ZERO text on characters) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      >
        <div
          ref={niWrapRef}
          onClick={() => stuntTriggerRef.current?.("ni")}
          style={{ transformStyle: "preserve-3d" }}
          className="pointer-events-auto absolute top-0 left-0 cursor-pointer select-none will-change-transform drop-shadow-[0_14px_24px_rgba(4,14,34,0.65)]"
        >
          <NiRobot character="ni" mood={niMood} size={80} external3d />
        </div>

        <div
          ref={naWrapRef}
          onClick={() => stuntTriggerRef.current?.("na")}
          style={{ transformStyle: "preserve-3d" }}
          className="pointer-events-auto absolute top-0 left-0 cursor-pointer select-none will-change-transform drop-shadow-[0_14px_24px_rgba(4,14,34,0.65)]"
        >
          <NiRobot character="na" mood={naMood} size={80} external3d />
        </div>
      </div>

      {/* Main Centered Auth Card */}
      <div className="relative z-10 mt-10 w-full max-w-[440px] sm:mt-0">
        {/* Brand Header */}
        <header className="mb-5 text-center">
          <div className="inline-flex items-center gap-2.5">
            <span className="font-display text-2xl font-extrabold tracking-tight text-white">
              nearfa
            </span>
            <span className="h-4 w-px bg-white/15" aria-hidden="true" />
            <span className="text-xs font-medium text-[#8FA2C7]">
              تعلّم اللغات بذكاء
            </span>
          </div>
        </header>

        <section className="rounded-[28px] border border-white/[0.1] bg-[#0F1830]/92 p-6 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.88)] backdrop-blur-xl">
          <div className="mb-5 text-right">
            <h1 className="font-display text-[22px] font-extrabold leading-snug tracking-tight text-white">
              {tab === "signin" ? "سجّل دخولك إلى حسابك" : "أنشئ حسابك الحقيقي"}
            </h1>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#93A5C9]">
              {tab === "signin"
                ? "أدخل بريدك الإلكتروني وكلمة المرور المحفوظة لاستعادة مستواك وتقدّمك فوراً."
                : "سجّل ببريدك الإلكتروني الحقيقي وكلمة مرور خاصة بك لحفظ تقدّمك ومستواك بأمان."}
            </p>
          </div>

          {/* Sign In / Sign Up Mode Switcher */}
          <div
            role="tablist"
            aria-label="تسجيل الدخول أو إنشاء حساب"
            className="mb-5 grid grid-cols-2 gap-1 rounded-2xl border border-white/[0.08] bg-[#091022] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "signin"}
              onClick={() => {
                setTab("signin");
                setErrorMsg(null);
              }}
              className={cn(
                "h-10 rounded-xl text-[13px] font-bold transition-all",
                tab === "signin"
                  ? "bg-[#172549] text-white shadow-sm ring-1 ring-white/10"
                  : "text-[#8396BC] hover:text-white/90",
              )}
            >
              تسجيل الدخول
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "signup"}
              onClick={() => {
                setTab("signup");
                setErrorMsg(null);
              }}
              className={cn(
                "h-10 rounded-xl text-[13px] font-bold transition-all",
                tab === "signup"
                  ? "bg-[#172549] text-white shadow-sm ring-1 ring-white/10"
                  : "text-[#8396BC] hover:text-white/90",
              )}
            >
              إنشاء حساب جديد
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 rounded-2xl border border-rose-400/35 bg-rose-500/12 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-rose-200"
            >
              {errorMsg}
            </div>
          )}

          {/* Real Email + Password Form (NO Verification Code) */}
          <form onSubmit={handleEmailSubmit} className="space-y-3.5" noValidate>
            {tab === "signup" && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#B4C4E2]">
                  الاسم الكامل
                </label>
                <div className="relative">
                  <UserIcon className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6F82A8]" />
                  <input
                    type="text"
                    required
                    value={name}
                    maxLength={40}
                    autoComplete="name"
                    onFocus={() => setTemporaryReaction("happy", "look")}
                    onBlur={releaseReaction}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="اكتب اسمك الحقيقي"
                    className="h-12 w-full rounded-2xl border border-white/[0.1] bg-[#0A1124] pl-3.5 pr-10 text-sm text-white outline-none transition placeholder:text-[#5B6E94] focus:border-[#2DD4BF]/65 focus:ring-2 focus:ring-[#2DD4BF]/15"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#B4C4E2]">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6F82A8]" />
                <input
                  type="email"
                  dir="ltr"
                  required
                  value={email}
                  maxLength={96}
                  autoComplete="email"
                  onFocus={() => setTemporaryReaction("look", "happy")}
                  onBlur={releaseReaction}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className="h-12 w-full rounded-2xl border border-white/[0.1] bg-[#0A1124] pl-3.5 pr-10 text-left text-sm text-white outline-none transition placeholder:text-[#5B6E94] focus:border-[#2DD4BF]/65 focus:ring-2 focus:ring-[#2DD4BF]/15"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#B4C4E2]">
                كلمة المرور {tab === "signup" ? "(٦ أحرف على الأقل)" : ""}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6F82A8]" />
                <input
                  type={showPassword ? "text" : "password"}
                  dir="ltr"
                  required
                  minLength={6}
                  maxLength={72}
                  autoComplete={tab === "signup" ? "new-password" : "current-password"}
                  value={password}
                  onFocus={() => setTemporaryReaction("shy", "shy")}
                  onBlur={releaseReaction}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-12 w-full rounded-2xl border border-white/[0.1] bg-[#0A1124] pl-11 pr-10 text-left text-sm text-white outline-none transition placeholder:text-[#5B6E94] focus:border-[#2DD4BF]/65 focus:ring-2 focus:ring-[#2DD4BF]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                  className="absolute left-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-[#7E92BA] transition hover:text-white"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isBusy}
              className="mt-1 flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2DD4BF] px-5 text-[15px] font-extrabold text-[#06141B] shadow-[0_14px_34px_-12px_rgba(45,212,191,0.55)] transition hover:bg-[#3CE4CE] active:scale-[0.985] disabled:opacity-65"
            >
              {busyEmail ? (
                <>
                  <LoaderCircle className="size-5 animate-spin" />
                  <span>{tab === "signup" ? "جارٍ إنشاء الحساب..." : "جارٍ تسجيل الدخول..."}</span>
                </>
              ) : (
                <span>{tab === "signup" ? "إنشاء الحساب والمتابعة" : "تسجيل الدخول"}</span>
              )}
            </button>
          </form>

          {/* Divider + Google Sign-In */}
          <div className="my-4 flex items-center gap-3">
            <span className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-[11px] font-medium text-[#7083AA]">أو الدخول السريع</span>
            <span className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <button
            type="button"
            disabled={isBusy}
            onClick={handleGoogleSignIn}
            onMouseEnter={() => setTemporaryReaction("happy", "happy")}
            onMouseLeave={releaseReaction}
            className="flex h-[50px] w-full items-center justify-center gap-3 rounded-2xl bg-white px-5 text-[14.5px] font-bold text-[#0B1122] shadow-[0_12px_28px_-12px_rgba(255,255,255,0.35)] transition hover:bg-[#F3F7FF] active:scale-[0.985] disabled:opacity-70"
          >
            {busyGoogle ? (
              <LoaderCircle className="size-5 animate-spin text-[#0B1122]" />
            ) : (
              <svg
                aria-hidden="true"
                width="19"
                height="19"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
            )}
            <span>{busyGoogle ? "جارٍ تسجيل الدخول..." : "المتابعة بحساب Google"}</span>
          </button>

          {/* Subtle Trust Footer */}
          <div className="mt-5 flex items-center justify-center gap-2 border-t border-white/[0.07] pt-4 text-[11.5px] text-[#7D90B8]">
            <ShieldCheck className="size-4 shrink-0 text-[#2DD4BF]" />
            <span>حساب موثّق بكلمة مرور مشفّرة ومزامن عبر أجهزتك</span>
          </div>
        </section>
      </div>
    </div>
  );
}
