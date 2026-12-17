import { lazy, type ComponentType } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = ComponentType<any>;
type PageLoader<T extends AnyComponent = AnyComponent> = () => Promise<{
  default: T;
}>;

const loadedSet = new Set<string>();

function makeNamedLoader<K extends string, M extends Record<K, AnyComponent>>(
  importer: () => Promise<M>,
  exportName: K,
): PageLoader<M[K]> {
  return () => importer().then((m) => ({ default: m[exportName] }));
}

export const ROUTE_LOADERS = {
  "/learn": makeNamedLoader(() => import("../pages/LearnPage"), "LearnPage"),
  "/learn/vocab": makeNamedLoader(() => import("../pages/LearnVocabPage"), "LearnVocabPage"),
  "/level-zero": makeNamedLoader(() => import("../pages/LevelZeroPage"), "LevelZeroPage"),
  "/level-zero/lesson": makeNamedLoader(
    () => import("../pages/LevelZeroLessonPage"),
    "LevelZeroLessonPage",
  ),
  "/lesson": makeNamedLoader(() => import("../pages/LessonPage"), "LessonPage"),
  "/words": makeNamedLoader(() => import("../pages/WordsPage"), "WordsPage"),
  "/sentences": makeNamedLoader(() => import("../pages/SentencesPage"), "SentencesPage"),
  "/specialties": makeNamedLoader(() => import("../pages/MedicalHubPage"), "MedicalHubPage"),
  "/specialties/detail": makeNamedLoader(
    () => import("../pages/MedicalSpecialtyPage"),
    "MedicalSpecialtyPage",
  ),
  "/specialties/lesson": makeNamedLoader(
    () => import("../pages/MedicalLessonPage"),
    "MedicalLessonPage",
  ),
  "/stories": makeNamedLoader(() => import("../pages/StoriesPage"), "StoriesPage"),
  "/stories/write": makeNamedLoader(
    () => import("../pages/UserStoryComposerPage"),
    "UserStoryComposerPage",
  ),
  "/stories/community": makeNamedLoader(
    () => import("../pages/CommunityStoryReaderPage"),
    "CommunityStoryReaderPage",
  ),
  "/illustrated-stories": makeNamedLoader(
    () => import("../pages/IllustratedStoriesPage"),
    "IllustratedStoriesPage",
  ),
  "/illustrated-stories/detail": makeNamedLoader(
    () => import("../pages/IllustratedStoryReaderPage"),
    "IllustratedStoryReaderPage",
  ),
  "/story": makeNamedLoader(() => import("../pages/StoryReaderPage"), "StoryReaderPage"),
  "/path-story": makeNamedLoader(() => import("../pages/PathStoryReaderPage"), "PathStoryReaderPage"),
  "/listening": makeNamedLoader(() => import("../pages/ListeningPage"), "ListeningPage"),
  "/listening/detail": makeNamedLoader(
    () => import("../pages/ListeningPlayerPage"),
    "ListeningPlayerPage",
  ),
  "/podcasts": makeNamedLoader(() => import("../pages/PodcastsPage"), "PodcastsPage"),
  "/podcasts/detail": makeNamedLoader(
    () => import("../pages/PodcastPlayerPage"),
    "PodcastPlayerPage",
  ),
  "/cartoons": makeNamedLoader(() => import("../pages/CartoonsPage"), "CartoonsPage"),
  "/real-cartoon": makeNamedLoader(
    () => import("../pages/RealCartoonPlayerPage"),
    "RealCartoonPlayerPage",
  ),
  "/school": makeNamedLoader(() => import("../pages/SchoolHubPage"), "SchoolHubPage"),
  "/school/grade": makeNamedLoader(() => import("../pages/SchoolGradePage"), "SchoolGradePage"),
  "/school/lesson": makeNamedLoader(() => import("../pages/SchoolLessonPage"), "SchoolLessonPage"),
  "/review": makeNamedLoader(() => import("../pages/ReviewPage"), "ReviewPage"),
  "/ai-coach": makeNamedLoader(() => import("../pages/AiStoryCoachPage"), "AiStoryCoachPage"),
  "/ni-na-call": makeNamedLoader(() => import("../pages/NiNaDialoguePage"), "NiNaDialoguePage"),
  "/top-300": makeNamedLoader(() => import("../pages/Top300Page"), "Top300Page"),
  "/placement": makeNamedLoader(() => import("../pages/PlacementTestPage"), "PlacementTestPage"),
  "/oxford-path": makeNamedLoader(() => import("../pages/OxfordPathPage"), "OxfordPathPage"),
  "/oxford/lesson": makeNamedLoader(() => import("../pages/OxfordLessonPage"), "OxfordLessonPage"),
  "/oxford/story": makeNamedLoader(
    () => import("../pages/OxfordStoryReaderPage"),
    "OxfordStoryReaderPage",
  ),
  "/sign-language": makeNamedLoader(() => import("../pages/SignLanguagePage"), "SignLanguagePage"),
  "/sign-language/lesson": makeNamedLoader(
    () => import("../pages/SignLessonPage"),
    "SignLessonPage",
  ),
  "/tracing": makeNamedLoader(() => import("../pages/TracingPracticePage"), "TracingPracticePage"),
  "/spelling": makeNamedLoader(() => import("../pages/SpellingPracticePage"), "SpellingPracticePage"),
  "/translate": makeNamedLoader(() => import("../pages/TranslatePage"), "TranslatePage"),
  "/vision-vocab": makeNamedLoader(() => import("../pages/VisionVocabPage"), "VisionVocabPage"),
  "/anatomy": makeNamedLoader(() => import("../pages/Anatomy3DPage"), "Anatomy3DPage"),
  "/grammar": makeNamedLoader(() => import("../pages/GrammarPage"), "GrammarPage"),
  "/kids": makeNamedLoader(() => import("../pages/KidsLearningPage"), "KidsLearningPage"),
  "/notebook": makeNamedLoader(() => import("../pages/NotebookPage"), "NotebookPage"),
  "/survival": makeNamedLoader(
    () => import("../pages/SurvivalPhrasebookPage"),
    "SurvivalPhrasebookPage",
  ),
  "/verbs-lab": makeNamedLoader(() => import("../pages/VerbsMasterLabPage"), "VerbsMasterLabPage"),
  "/confusables": makeNamedLoader(() => import("../pages/ConfusablesPage"), "ConfusablesPage"),
  "/dictation": makeNamedLoader(() => import("../pages/QuickDictationPage"), "QuickDictationPage"),
  "/places": makeNamedLoader(() => import("../pages/PlacesHubPage"), "PlacesHubPage"),
  "/places/detail": makeNamedLoader(() => import("../pages/PlaceDetailPage"), "PlaceDetailPage"),
  "/roleplay": makeNamedLoader(() => import("../pages/RoleplayPage"), "RoleplayPage"),
  "/idioms": makeNamedLoader(() => import("../pages/IdiomsPage"), "IdiomsPage"),
  "/sentence-builder": makeNamedLoader(
    () => import("../pages/SentenceBuilderPage"),
    "SentenceBuilderPage",
  ),
  "/profile": makeNamedLoader(() => import("../pages/ProfilePage"), "ProfilePage"),
  "/settings": makeNamedLoader(() => import("../pages/SettingsPage"), "SettingsPage"),
  "/guide": makeNamedLoader(() => import("../pages/DaliniGuidePage"), "DaliniGuidePage"),
  "/nir-pass": makeNamedLoader(() => import("../pages/NirPassPage"), "NirPassPage"),
  "/events": makeNamedLoader(() => import("../pages/EventsPage"), "EventsPage"),
  "/dev/events": makeNamedLoader(() => import("../pages/DevEventsPage"), "DevEventsPage"),
} as const;

export type PrefetchRouteKey = keyof typeof ROUTE_LOADERS;

export const LazyPages = {
  LearnPage: lazy(ROUTE_LOADERS["/learn"]),
  LearnVocabPage: lazy(ROUTE_LOADERS["/learn/vocab"]),
  LevelZeroPage: lazy(ROUTE_LOADERS["/level-zero"]),
  LevelZeroLessonPage: lazy(ROUTE_LOADERS["/level-zero/lesson"]),
  LessonPage: lazy(ROUTE_LOADERS["/lesson"]),
  WordsPage: lazy(ROUTE_LOADERS["/words"]),
  SentencesPage: lazy(ROUTE_LOADERS["/sentences"]),
  MedicalHubPage: lazy(ROUTE_LOADERS["/specialties"]),
  MedicalSpecialtyPage: lazy(ROUTE_LOADERS["/specialties/detail"]),
  MedicalLessonPage: lazy(ROUTE_LOADERS["/specialties/lesson"]),
  StoriesPage: lazy(ROUTE_LOADERS["/stories"]),
  UserStoryComposerPage: lazy(ROUTE_LOADERS["/stories/write"]),
  CommunityStoryReaderPage: lazy(ROUTE_LOADERS["/stories/community"]),
  IllustratedStoriesPage: lazy(ROUTE_LOADERS["/illustrated-stories"]),
  IllustratedStoryReaderPage: lazy(ROUTE_LOADERS["/illustrated-stories/detail"]),
  StoryReaderPage: lazy(ROUTE_LOADERS["/story"]),
  PathStoryReaderPage: lazy(ROUTE_LOADERS["/path-story"]),
  ListeningPage: lazy(ROUTE_LOADERS["/listening"]),
  ListeningPlayerPage: lazy(ROUTE_LOADERS["/listening/detail"]),
  PodcastsPage: lazy(ROUTE_LOADERS["/podcasts"]),
  PodcastPlayerPage: lazy(ROUTE_LOADERS["/podcasts/detail"]),
  CartoonsPage: lazy(ROUTE_LOADERS["/cartoons"]),
  RealCartoonPlayerPage: lazy(ROUTE_LOADERS["/real-cartoon"]),
  SchoolHubPage: lazy(ROUTE_LOADERS["/school"]),
  SchoolGradePage: lazy(ROUTE_LOADERS["/school/grade"]),
  SchoolLessonPage: lazy(ROUTE_LOADERS["/school/lesson"]),
  ReviewPage: lazy(ROUTE_LOADERS["/review"]),
  AiStoryCoachPage: lazy(ROUTE_LOADERS["/ai-coach"]),
  NiNaDialoguePage: lazy(ROUTE_LOADERS["/ni-na-call"]),
  Top300Page: lazy(ROUTE_LOADERS["/top-300"]),
  PlacementTestPage: lazy(ROUTE_LOADERS["/placement"]),
  OxfordPathPage: lazy(ROUTE_LOADERS["/oxford-path"]),
  OxfordLessonPage: lazy(ROUTE_LOADERS["/oxford/lesson"]),
  OxfordStoryReaderPage: lazy(ROUTE_LOADERS["/oxford/story"]),
  SignLanguagePage: lazy(ROUTE_LOADERS["/sign-language"]),
  SignLessonPage: lazy(ROUTE_LOADERS["/sign-language/lesson"]),
  TracingPracticePage: lazy(ROUTE_LOADERS["/tracing"]),
  SpellingPracticePage: lazy(ROUTE_LOADERS["/spelling"]),
  TranslatePage: lazy(ROUTE_LOADERS["/translate"]),
  VisionVocabPage: lazy(ROUTE_LOADERS["/vision-vocab"]),
  Anatomy3DPage: lazy(ROUTE_LOADERS["/anatomy"]),
  GrammarPage: lazy(ROUTE_LOADERS["/grammar"]),
  KidsLearningPage: lazy(ROUTE_LOADERS["/kids"]),
  NotebookPage: lazy(ROUTE_LOADERS["/notebook"]),
  SurvivalPhrasebookPage: lazy(ROUTE_LOADERS["/survival"]),
  VerbsMasterLabPage: lazy(ROUTE_LOADERS["/verbs-lab"]),
  ConfusablesPage: lazy(ROUTE_LOADERS["/confusables"]),
  QuickDictationPage: lazy(ROUTE_LOADERS["/dictation"]),
  PlacesHubPage: lazy(ROUTE_LOADERS["/places"]),
  PlaceDetailPage: lazy(ROUTE_LOADERS["/places/detail"]),
  RoleplayPage: lazy(ROUTE_LOADERS["/roleplay"]),
  IdiomsPage: lazy(ROUTE_LOADERS["/idioms"]),
  SentenceBuilderPage: lazy(ROUTE_LOADERS["/sentence-builder"]),
  ProfilePage: lazy(ROUTE_LOADERS["/profile"]),
  SettingsPage: lazy(ROUTE_LOADERS["/settings"]),
  DaliniGuidePage: lazy(ROUTE_LOADERS["/guide"]),
  NirPassPage: lazy(ROUTE_LOADERS["/nir-pass"]),
  EventsPage: lazy(ROUTE_LOADERS["/events"]),
  DevEventsPage: lazy(ROUTE_LOADERS["/dev/events"]),
};

function resolveLoaderKey(path: string): PrefetchRouteKey | null {
  const clean = path.split("?")[0].split("#")[0];
  if (clean in ROUTE_LOADERS) return clean as PrefetchRouteKey;
  if (clean.startsWith("/lesson/")) return "/lesson";
  if (clean.startsWith("/specialties/") || clean.startsWith("/medical/")) {
    return clean.includes("/lesson/") ? "/specialties/lesson" : "/specialties/detail";
  }
  if (clean.startsWith("/story/")) return "/story";
  if (clean.startsWith("/oxford/lesson/")) return "/oxford/lesson";
  if (clean.startsWith("/school/grade/")) return "/school/grade";
  if (clean.startsWith("/school/lesson/")) return "/school/lesson";
  if (clean.startsWith("/places/")) return "/places/detail";
  return null;
}

export function prefetchRoute(path: string): void {
  const key = resolveLoaderKey(path);
  if (!key || loadedSet.has(key)) return;
  loadedSet.add(key);
  void ROUTE_LOADERS[key]().catch(() => {
    loadedSet.delete(key);
  });
}

let prewarmed = false;

export function prewarmCoreRoutes(): void {
  if (prewarmed || typeof window === "undefined") return;
  prewarmed = true;

  // Skip aggressive background prewarming on data-saver or slow mobile networks
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData || /2g/.test(nav.connection?.effectiveType || "")) {
    return;
  }

  // Only prewarm the 2 most-used lightweight entry routes; all others load on interaction
  const targets: PrefetchRouteKey[] = ["/learn", "/specialties"];

  const run = () => {
    targets.forEach((key, idx) => {
      window.setTimeout(() => prefetchRoute(key), idx * 900);
    });
  };

  const ric = (
    window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void;
    }
  ).requestIdleCallback;

  if (typeof ric === "function") {
    ric(run, { timeout: 3500 });
  } else {
    globalThis.setTimeout(run, 2800);
  }
}
