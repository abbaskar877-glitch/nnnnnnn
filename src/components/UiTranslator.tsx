import { useEffect, useLayoutEffect, useRef } from "react";
import { usePrefs } from "../lib/prefs";
import { CORE_UI_TRANSLATIONS, getUiLangInfo, lookupCoreUiTranslation } from "../lib/uiLanguages";

const DEFAULT_TITLE_AR = "nearfa — رحلتك في تعلّم اللغات";

const ARABIC_CHAR_RE = /[\u0600-\u06FF]/;
const PERSIAN_ONLY_RE = /[پچژگ]/;
const STORAGE_PREFIX = "nearfa-ui-i18n-v1::";
const ATTRS = ["placeholder", "title", "aria-label"] as const;

const originalTextMap = new WeakMap<Text, string>();
const originalAttrMap = new WeakMap<Element, Partial<Record<(typeof ATTRS)[number], string>>>();
const memoryLangCache = new Map<string, Record<string, string>>();
const prefetchedBundles = new Set<string>();
const inflightBundles = new Map<string, Promise<void>>();

const TOP_PREWARM_LANGS = ["en", "fr", "de", "es", "tr", "fa", "ru", "ja", "ko", "zh", "ur"];

function readLocalCache(lang: string): Record<string, string> {
  const existing = memoryLangCache.get(lang);
  if (existing) return existing;
  const base: Record<string, string> = {
    ...(CORE_UI_TRANSLATIONS[lang] ?? CORE_UI_TRANSLATIONS[lang.split("-")[0]] ?? {}),
  };
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${lang}`);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>;
      if (parsed && typeof parsed === "object") {
        Object.assign(base, parsed);
      }
    }
  } catch {
    // ignore storage errors
  }
  memoryLangCache.set(lang, base);
  return base;
}

function writeLocalCache(lang: string, map: Record<string, string>) {
  memoryLangCache.set(lang, map);
  try {
    const entries = Object.entries(map);
    const trimmed = entries.length > 2800 ? Object.fromEntries(entries.slice(-2800)) : map;
    localStorage.setItem(`${STORAGE_PREFIX}${lang}`, JSON.stringify(trimmed));
  } catch {
    // ignore quota errors
  }
}

/**
 * Pre-fetches a UI language's cached server bundle directly into RAM so switching
 * to that language happens synchronously in <1ms with zero visible flash.
 */
export function prefetchUiLanguageBundle(lang: string): Promise<void> {
  const clean = (lang || "").trim().toLowerCase();
  if (!clean || clean === "ar") return Promise.resolve();
  // Always hydrate RAM cache from core dictionary + localStorage synchronously first
  readLocalCache(clean);
  if (prefetchedBundles.has(clean)) return Promise.resolve();
  const existing = inflightBundles.get(clean);
  if (existing) return existing;

  const promise = fetch(`/api/ui-translate/bundle?lang=${encodeURIComponent(clean)}`)
    .then((r) => (r.ok ? (r.json() as Promise<{ translations?: Record<string, string> }>) : null))
    .then((payload) => {
      prefetchedBundles.add(clean);
      if (payload?.translations && Object.keys(payload.translations).length > 0) {
        const cache = readLocalCache(clean);
        Object.assign(cache, payload.translations);
        writeLocalCache(clean, cache);
      }
    })
    .catch(() => {})
    .finally(() => {
      inflightBundles.delete(clean);
    });

  inflightBundles.set(clean, promise);
  return promise;
}

function shouldSkipElement(el: Element | null, activeLearningLang: string): boolean {
  if (!el) return true;
  if (el.closest("[data-no-ui-translate='true']")) return true;
  const tag = el.tagName;
  if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "CODE" || tag === "PRE") {
    return true;
  }
  if (el instanceof HTMLElement && el.isContentEditable) return true;
  if (
    (activeLearningLang === "fa" ||
      activeLearningLang === "ur" ||
      activeLearningLang === "ps" ||
      activeLearningLang === "ar") &&
    el.closest("[data-target-text='true']")
  ) {
    return true;
  }
  return false;
}

function splitOuterWhitespace(str: string): { lead: string; core: string; trail: string } {
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(str);
  if (!m) return { lead: "", core: str, trail: "" };
  return { lead: m[1], core: m[2], trail: m[3] };
}

export function UiTranslator() {
  const [prefs] = usePrefs();
  const uiLang = prefs.uiLang || "ar";
  const activeLearningLang = prefs.active || "en";
  const queuedRef = useRef<Set<string>>(new Set());
  const failedRef = useRef<Set<string>>(new Set());
  const flushingRef = useRef(false);
  const microtaskScheduledRef = useRef(false);
  const applyingRef = useRef(false);
  const hasTranslatedNonArRef = useRef(false);

  // Zero startup network burst when on default Arabic; only hydrate non-Arabic language when selected
  useEffect(() => {
    if (uiLang === "ar") return;
    readLocalCache(uiLang);
  }, [uiLang]);

  // useLayoutEffect guarantees cached & core translations apply BEFORE the browser paints!
  useLayoutEffect(() => {
    queuedRef.current.clear();
    failedRef.current.clear();

    if (uiLang === "ar") {
      if (document.title !== DEFAULT_TITLE_AR) document.title = DEFAULT_TITLE_AR;
      if (!hasTranslatedNonArRef.current) {
        return;
      }
    } else {
      hasTranslatedNonArRef.current = true;
    }

    const applyTree = (root: Node) => {
      if (applyingRef.current) return;
      applyingRef.current = true;
      try {
        const cache = uiLang === "ar" ? null : readLocalCache(uiLang);

        const walkNode = (node: Node) => {
          if (node.nodeType === Node.TEXT_NODE) {
            const textNode = node as Text;
            const parent = textNode.parentElement;
            if (shouldSkipElement(parent, activeLearningLang)) return;

            const currentVal = textNode.nodeValue ?? "";
            let orig = originalTextMap.get(textNode);

            if (uiLang === "ar") {
              if (orig !== undefined && currentVal !== orig) {
                textNode.nodeValue = orig;
              }
              return;
            }

            if (
              orig === undefined ||
              (ARABIC_CHAR_RE.test(currentVal) &&
                currentVal !== orig &&
                !Object.values(cache ?? {}).includes(currentVal.trim()))
            ) {
              const isTargetScript =
                (activeLearningLang === "fa" ||
                  activeLearningLang === "ur" ||
                  activeLearningLang === "ps") &&
                (PERSIAN_ONLY_RE.test(currentVal) ||
                  /[ٹڈڑںہھےټځڅډړږښګڼېۍ]/.test(currentVal));
              if (ARABIC_CHAR_RE.test(currentVal) && !isTargetScript) {
                orig = currentVal;
                originalTextMap.set(textNode, orig);
              }
            }

            if (!orig || !ARABIC_CHAR_RE.test(orig)) return;
            const { lead, core, trail } = splitOuterWhitespace(orig);
            if (!core || core.length > 500) return;

            const translated = lookupCoreUiTranslation(uiLang, core, cache);
            if (translated) {
              const formatted = `${lead}${translated}${trail}`;
              if (textNode.nodeValue !== formatted) {
                textNode.nodeValue = formatted;
              }
            } else if (!failedRef.current.has(core)) {
              queuedRef.current.add(core);
            }
            return;
          }

          if (node.nodeType === Node.ELEMENT_NODE) {
            const el = node as Element;
            if (shouldSkipElement(el, activeLearningLang)) return;

            for (const attr of ATTRS) {
              const curAttr = el.getAttribute(attr);
              if (curAttr === null) continue;
              let store = originalAttrMap.get(el);
              let origAttr = store?.[attr];

              if (uiLang === "ar") {
                if (origAttr !== undefined && curAttr !== origAttr) {
                  el.setAttribute(attr, origAttr);
                }
                continue;
              }

              if (
                origAttr === undefined ||
                (ARABIC_CHAR_RE.test(curAttr) && curAttr !== origAttr)
              ) {
                if (ARABIC_CHAR_RE.test(curAttr)) {
                  if (!store) {
                    store = {};
                    originalAttrMap.set(el, store);
                  }
                  store[attr] = curAttr;
                  origAttr = curAttr;
                }
              }

              if (!origAttr || !ARABIC_CHAR_RE.test(origAttr)) continue;
              const { core } = splitOuterWhitespace(origAttr);
              if (!core || core.length > 500) continue;
              const translated = lookupCoreUiTranslation(uiLang, core, cache);
              if (translated) {
                if (el.getAttribute(attr) !== translated) {
                  el.setAttribute(attr, translated);
                }
              } else if (!failedRef.current.has(core)) {
                queuedRef.current.add(core);
              }
            }

            for (let i = 0; i < node.childNodes.length; i++) {
              walkNode(node.childNodes[i]);
            }
          }
        };

        walkNode(root);
      } finally {
        applyingRef.current = false;
      }
    };

    const scheduleFlush = () => {
      if (uiLang === "ar" || queuedRef.current.size === 0 || flushingRef.current) return;
      if (microtaskScheduledRef.current) return;
      microtaskScheduledRef.current = true;
      queueMicrotask(() => {
        microtaskScheduledRef.current = false;
        void flushQueue();
      });
    };

    const flushQueue = async () => {
      if (uiLang === "ar" || flushingRef.current || queuedRef.current.size === 0) return;
      flushingRef.current = true;
      const batch = Array.from(queuedRef.current).slice(0, 60);
      for (const item of batch) queuedRef.current.delete(item);

      try {
        const langInfo = getUiLangInfo(uiLang);
        const res = await fetch("/api/ui-translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            targetLang: uiLang,
            targetLangName: langInfo.nameEn || langInfo.native,
            texts: batch,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as { translations?: Record<string, string> };
          const incoming = data.translations ?? {};
          const cache = readLocalCache(uiLang);
          let changed = false;
          for (const src of batch) {
            if (incoming[src]) {
              cache[src] = incoming[src];
              changed = true;
            } else {
              failedRef.current.add(src);
            }
          }
          if (changed) {
            writeLocalCache(uiLang, cache);
            if (document.body) applyTree(document.body);
          }
        } else {
          for (const src of batch) failedRef.current.add(src);
        }
      } catch {
        for (const src of batch) failedRef.current.add(src);
      } finally {
        flushingRef.current = false;
        if (queuedRef.current.size > 0) {
          scheduleFlush();
        }
      }
    };

    let cancelled = false;
    if (uiLang !== "ar") {
      void prefetchUiLanguageBundle(uiLang).then(() => {
        if (!cancelled && document.body) {
          applyTree(document.body);
        }
      });
    }

    if (uiLang === "ar") {
      if (document.body) applyTree(document.body);
      hasTranslatedNonArRef.current = false;
      return;
    }

    const nextTitle = lookupCoreUiTranslation(uiLang, DEFAULT_TITLE_AR, readLocalCache(uiLang));
    if (nextTitle && document.title !== nextTitle) document.title = nextTitle;

    if (document.body) {
      applyTree(document.body);
      scheduleFlush();
    }

    // Synchronous microtask DOM translation: translates newly rendered nodes BEFORE the next paint!
    const observer = new MutationObserver((mutations) => {
      if (applyingRef.current) return;
      const targets = new Set<Node>();
      for (const m of mutations) {
        if (m.type === "characterData" || m.type === "attributes") {
          targets.add(m.target);
        } else if (m.type === "childList") {
          m.addedNodes.forEach((n) => targets.add(n));
        }
      }
      if (targets.size === 0) return;
      targets.forEach((n) => {
        if (document.body?.contains(n)) applyTree(n);
      });
      scheduleFlush();
    });

    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [...ATTRS],
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [uiLang, activeLearningLang]);

  return null;
}
