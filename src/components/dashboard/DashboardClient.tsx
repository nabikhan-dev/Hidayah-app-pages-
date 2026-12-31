"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Globe2,
  Layers,
  LayoutDashboard,
  Menu,
  MessageSquare,
  RefreshCw,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Star,
  TabletSmartphone,
  ThumbsUp,
  TrendingDown,
  TrendingUp,
  UserMinus,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SOFT_SPRING, STANDARD_EASE } from "@/components/MotionPrimitives";
import { withBasePath } from "@/lib/basePath";
import {
  AcquisitionChannelsChart,
  DownloadsAreaChart,
  InstallsVsUninstallsChart,
  LanguageDonutChart,
  PrayerActivityBars,
  RatingDistributionBars,
  RetentionCohortGrid,
} from "./DashboardCharts";
import {
  ACQUISITION_CHANNELS,
  APP_RELEASES,
  DEVICE_MODELS,
  DOWNLOAD_SERIES,
  FEATURE_USAGE,
  FORM_FACTORS,
  INITIAL_FEEDBACK,
  INITIAL_REVIEWS,
  KPI_DATA,
  LANGUAGE_BREAKDOWN,
  LIVE_ACTIVITY_FEED,
  PRAYER_PEAKS,
  QUICK_REPLY_TEMPLATES,
  RATING_DISTRIBUTION,
  RETENTION_COHORTS,
  STORE_FUNNEL,
  TOP_REGIONS,
  formatCompactNumber,
  type AppLanguage,
  type AppReview,
  type DashboardTab,
  type FeedbackItem,
  type FeedbackStatus,
  type PlatformFilter,
  type TimeRange,
} from "./dashboardData";

const TIME_RANGES: TimeRange[] = ["7D", "30D", "90D", "1Y"];

const PLATFORM_OPTIONS: { id: PlatformFilter; label: string }[] = [
  { id: "all", label: "All Platforms" },
  { id: "android", label: "Google Play" },
  { id: "ios", label: "App Store" },
];

const FEEDBACK_STATUSES: FeedbackStatus[] = [
  "Open",
  "In Review",
  "Planned",
  "Resolved",
];

function StatusPill({ status }: { status: FeedbackStatus }) {
  const styles: Record<FeedbackStatus, string> = {
    Open: "bg-[#F3DC8E]/60 text-[#0B4B37] border-[#C8A84E]/40",
    "In Review": "bg-[#DFE9E0] text-[#0B4B37] border-[#BBD0BD]",
    Planned: "bg-[#0B4B37] text-[#F3DC8E] border-[#0B4B37]",
    Resolved: "bg-[#F0EDE4] text-[#4A5650] border-[#D8D3C6]",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function PlatformBadge({ platform }: { platform: "android" | "ios" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
        platform === "android"
          ? "bg-[#DFE9E0] text-[#0B4B37]"
          : "bg-[#F2E5BA] text-[#5C4914]"
      }`}
    >
      <Smartphone className="h-3 w-3" strokeWidth={1.8} />
      {platform === "android" ? "Google Play" : "App Store"}
    </span>
  );
}

function StarRow({ rating, size = 13 }: { rating: number; size?: number }) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          strokeWidth={1.6}
          className={
            n <= rating
              ? "fill-[#C8A84E] text-[#C8A84E]"
              : "fill-transparent text-[#D6CFBE]"
          }
        />
      ))}
    </span>
  );
}

export function DashboardClient() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [timeRange, setTimeRange] = useState<TimeRange>("30D");
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>("all");
  const [chartMetric, setChartMetric] = useState<
    "downloads" | "lifecycle" | "active"
  >("downloads");
  const [pulseFilter, setPulseFilter] = useState<"all" | "installs" | "ratings">(
    "all"
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Reviews UI state
  const [reviews, setReviews] = useState<AppReview[]>(INITIAL_REVIEWS);
  const [starFilter, setStarFilter] = useState<"all" | "5" | "4" | "low">("all");
  const [langFilter, setLangFilter] = useState<"all" | AppLanguage>("all");
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");

  // Feedback UI state
  const [feedbackItems, setFeedbackItems] =
    useState<FeedbackItem[]>(INITIAL_FEEDBACK);
  const [feedbackFilter, setFeedbackFilter] = useState<"All" | FeedbackStatus>(
    "All"
  );
  const [selectedFeedbackId, setSelectedFeedbackId] = useState<string>(
    INITIAL_FEEDBACK[0].id
  );

  // Toast feedback state
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const kpi = KPI_DATA[timeRange][platformFilter];
  const chartData = DOWNLOAD_SERIES[timeRange];
  const ratingBuckets = RATING_DISTRIBUTION[platformFilter];

  const openFeedbackCount = feedbackItems.filter(
    (item) => item.status === "Open" || item.status === "In Review"
  ).length;

  const navItems: {
    id: DashboardTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: string;
  }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "downloads", label: "Installs & Growth", icon: Download },
    {
      id: "reviews",
      label: "Ratings & Reviews",
      icon: Star,
      badge: `${reviews.length}`,
    },
    { id: "engagement", label: "Users & Engagement", icon: Users },
    {
      id: "releases",
      label: "Releases & Feedback",
      icon: Rocket,
      badge: `${openFeedbackCount}`,
    },
  ];

  const activeNavMeta =
    navItems.find((item) => item.id === activeTab) ?? navItems[0];

  const filteredRegions = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return TOP_REGIONS.filter((region) => {
      if (!q) return true;
      return (
        region.country.toLowerCase().includes(q) ||
        region.topCity.toLowerCase().includes(q) ||
        region.primaryLang.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      if (platformFilter === "android")
        return b.androidDownloads - a.androidDownloads;
      if (platformFilter === "ios") return b.iosDownloads - a.iosDownloads;
      return b.downloads - a.downloads;
    });
  }, [globalSearch, platformFilter]);

  const filteredReviews = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return reviews.filter((rev) => {
      if (platformFilter !== "all" && rev.platform !== platformFilter) {
        return false;
      }
      if (langFilter !== "all" && rev.language !== langFilter) {
        return false;
      }
      if (starFilter === "5" && rev.rating !== 5) return false;
      if (starFilter === "4" && rev.rating !== 4) return false;
      if (starFilter === "low" && rev.rating > 3) return false;
      if (q) {
        return (
          rev.author.toLowerCase().includes(q) ||
          rev.title.toLowerCase().includes(q) ||
          rev.comment.toLowerCase().includes(q) ||
          rev.location.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [reviews, platformFilter, langFilter, starFilter, globalSearch]);

  const filteredFeedback = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return feedbackItems.filter((item) => {
      if (feedbackFilter !== "All" && item.status !== feedbackFilter) {
        return false;
      }
      if (platformFilter !== "all" && item.platform !== platformFilter) {
        return false;
      }
      if (q) {
        return (
          item.subject.toLowerCase().includes(q) ||
          item.message.toLowerCase().includes(q) ||
          item.userLocation.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [feedbackItems, feedbackFilter, platformFilter, globalSearch]);

  const selectedFeedback =
    feedbackItems.find((i) => i.id === selectedFeedbackId) ??
    filteredFeedback[0] ??
    feedbackItems[0];

  const handlePostReply = (reviewId: string) => {
    const trimmed = replyDraft.trim();
    if (!trimmed) return;
    setReviews((prev) =>
      prev.map((rev) =>
        rev.id === reviewId
          ? {
              ...rev,
              reply: {
                text: trimmed,
                date: "Dec 31, 2026",
              },
            }
          : rev
      )
    );
    setReplyingToId(null);
    setReplyDraft("");
    showToast("Reply saved in dashboard preview (UI only).");
  };

  const handleUpdateFeedbackStatus = (id: string, status: FeedbackStatus) => {
    setFeedbackItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    showToast(`Marked feedback as "${status}" (UI preview).`);
  };

  const repliedCount = reviews.filter((r) => Boolean(r.reply)).length;
  const replyRate = Math.round((repliedCount / Math.max(reviews.length, 1)) * 100);

  const filteredPulseEvents = useMemo(() => {
    return LIVE_ACTIVITY_FEED.filter((ev) => {
      if (platformFilter !== "all" && ev.platform !== platformFilter) {
        return false;
      }
      if (pulseFilter === "installs") {
        return ev.type !== "rating";
      }
      if (pulseFilter === "ratings") {
        return ev.type === "rating";
      }
      return true;
    });
  }, [platformFilter, pulseFilter]);

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        {/* Brand header on light surface */}
        <div className="flex items-center justify-between px-2 pt-1 pb-5">
          <Link
            href="/"
            className="group flex flex-col gap-1 transition-opacity hover:opacity-85"
          >
            <Image
              src={withBasePath("/images/logo.png")}
              alt="Hidayah Pro"
              width={142}
              height={31}
              priority
              className="h-[28px] w-auto object-contain"
            />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F6A64]">
              Analytics Console
            </span>
          </Link>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close sidebar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0EDE4] text-[#0B4B37]"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav aria-label="Dashboard sections" className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  if (isMobile) setMobileMenuOpen(false);
                }}
                className={`relative flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-[#4A5650] hover:bg-[#F0EDE4]/80 hover:text-[#0B4B37]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={
                      isMobile
                        ? "dashboard-nav-pill-mobile"
                        : "dashboard-nav-pill"
                    }
                    transition={SOFT_SPRING}
                    className="absolute inset-0 rounded-xl bg-[#134A37]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  <Icon
                    className={`h-[17px] w-[17px] ${
                      isActive ? "text-[#E5C56B]" : "text-[#5F6A64]"
                    }`}
                    strokeWidth={1.8}
                  />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 text-[10.5px] font-bold tabular-nums ${
                      isActive
                        ? "bg-white/15 text-[#F3DC8E]"
                        : "bg-[#EAE6DB] text-[#0B4B37]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Privacy Note */}
        <div className="mt-6 rounded-2xl border border-[#D4E1D6] bg-[#DFE9E0]/65 p-3.5">
          <div className="flex items-center gap-2 text-[11.5px] font-bold text-[#0B4B37]">
            <ShieldCheck className="h-4 w-4 text-[#0B4B37]" strokeWidth={1.8} />
            UI Preview Mode
          </div>
          <p className="mt-1.5 text-[11.5px] leading-[1.5] text-[#45544E]">
            Showing sample app metrics for Google Play &amp; App Store. No live
            user tracking or server data is collected.
          </p>
        </div>
      </div>

      {/* Bottom Live App Card (.emerald-surface with gold crescent mark) */}
      <div className="emerald-surface mt-6 rounded-2xl p-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
            <Image
              src={withBasePath("/images/hidayah-mark.png")}
              alt="Hidayah Pro crescent mark"
              width={26}
              height={26}
              className="h-6 w-auto object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-white">
              Hidayah Pro v2.4.1
            </p>
            <p className="text-[11px] text-[#E5C56B] tabular-nums">
              648.3K Installs · 4.94 ★
            </p>
            <p className="text-[10.5px] text-white/70">
              Play 5.0 ★ · iOS 4.86 ★
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-white/80">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E5C56B]" />0 Ads · Free
          </span>
          <Link
            href="/"
            className="font-semibold text-[#F3DC8E] transition-opacity hover:opacity-80"
          >
            Website →
          </Link>
        </div>
      </div>
    </div>
  );

  const renderFilterPills = (darkSurface = false) => (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* Platform Filter */}
      <div
        role="group"
        aria-label="Platform filter"
        className={`inline-flex items-center rounded-full border p-1 ${
          darkSurface
            ? "border-white/15 bg-white/10"
            : "border-[#EAE3D2] bg-[#FDFBF6]"
        }`}
      >
        {PLATFORM_OPTIONS.map((opt) => {
          const isActive = platformFilter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPlatformFilter(opt.id)}
              className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                isActive
                  ? darkSurface
                    ? "bg-[#E5C56B] text-[#0B4B37]"
                    : "bg-[#134A37] text-white"
                  : darkSurface
                    ? "text-white/80 hover:text-white"
                    : "text-[#4A5650] hover:text-[#0B4B37]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Time Range Filter */}
      <div
        role="group"
        aria-label="Time range filter"
        className={`inline-flex items-center rounded-full border p-1 ${
          darkSurface
            ? "border-white/15 bg-white/10"
            : "border-[#EAE3D2] bg-[#FDFBF6]"
        }`}
      >
        {TIME_RANGES.map((range) => {
          const isActive = timeRange === range;
          return (
            <button
              key={range}
              type="button"
              onClick={() => setTimeRange(range)}
              className={`rounded-full px-3 py-1 text-[12px] font-bold tabular-nums transition-colors cursor-pointer ${
                isActive
                  ? darkSurface
                    ? "bg-white text-[#0B4B37]"
                    : "bg-[#F3DC8E] text-[#0B4B37]"
                  : darkSurface
                    ? "text-white/75 hover:text-white"
                    : "text-[#4A5650] hover:text-[#0B4B37]"
              }`}
            >
              {range}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F3E8] text-[#0B4B37] lg:flex">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-[264px] lg:shrink-0 lg:border-r lg:border-[#EAE6DB] lg:bg-[#FDFBF6]">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[#0B4B37]/40 backdrop-blur-[2px] lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: STANDARD_EASE }}
              className="fixed inset-y-0 left-0 z-50 w-[272px] border-r border-[#EAE6DB] bg-[#FDFBF6] shadow-2xl lg:hidden"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 border-b border-[#EAE6DB] bg-[#F8F3E8]/95 backdrop-blur-md">
          <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open dashboard navigation"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EAE3D2] bg-white text-[#0B4B37] lg:hidden"
              >
                <Menu size={18} />
              </button>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F6A64]">
                  Dashboard / {activeNavMeta.label}
                </p>
                <h1 className="truncate text-[18px] font-extrabold tracking-tight text-[#0B4B37] sm:text-[20px]">
                  {activeNavMeta.label}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Search Input */}
              <div className="relative hidden md:block">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7A847E]" />
                <input
                  type="search"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="Search countries, reviews..."
                  aria-label="Search dashboard"
                  className="h-9 w-[210px] rounded-full border border-[#EAE3D2] bg-white pl-9 pr-4 text-[12.5px] text-[#0B4B37] placeholder:text-[#8A948E] focus:border-[#0B4B37] focus:outline-none xl:w-[250px]"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  showToast(
                    `Exported Hidayah Pro ${timeRange} (${platformFilter.toUpperCase()}) summary preview.`
                  )
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#EAE3D2] bg-white px-3.5 text-[12.5px] font-semibold text-[#0B4B37] transition-colors hover:bg-[#DFE9E0] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={2} />
                <span className="hidden sm:inline">Export Report</span>
              </button>

              <Link
                href="/"
                className="hidden h-9 items-center gap-1.5 rounded-full bg-[#134A37] px-4 text-[12.5px] font-medium text-white transition-colors hover:bg-[#0C3829] sm:inline-flex"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Website
              </Link>

              <div
                title="Stratix Solutions"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7B95D] bg-[#F3DC8E] text-[12px] font-extrabold text-[#0B4B37]"
              >
                SS
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {/* Compact Filter Strip on sub-views */}
          {activeTab !== "overview" && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EAE6DB] bg-white px-4 py-3 shadow-[0_6px_22px_rgba(11,75,55,0.04)]">
              <div className="flex items-center gap-2 text-[12.5px] text-[#5F6A64]">
                <Activity className="h-4 w-4 text-[#0B4B37]" />
                <span>
                  Viewing{" "}
                  <strong className="text-[#0B4B37]">
                    {platformFilter === "all"
                      ? "Google Play & App Store"
                      : platformFilter === "android"
                        ? "Google Play"
                        : "App Store"}
                  </strong>{" "}
                  · Last <strong className="text-[#0B4B37]">{timeRange}</strong>
                </span>
              </div>
              {renderFilterPills(false)}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: STANDARD_EASE }}
              className="space-y-6"
            >
              {/* ======================== OVERVIEW TAB ======================== */}
              {activeTab === "overview" && (
                <>
                  {/* Hero Emerald Banner */}
                  <section className="emerald-surface rounded-[24px] p-6 text-white sm:p-8 lg:p-9">
                    <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
                      <div className="max-w-[660px]">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F3DC8E]">
                          <span className="h-2 w-2 rounded-full bg-[#E5C56B]" />
                          All Stores Healthy · UI Preview
                        </div>
                        <h2 className="mt-3 text-[26px] font-extrabold leading-[1.15] tracking-tight sm:text-[34px]">
                          Assalamu Alaikum, Stratix Team
                        </h2>
                        <p className="mt-2 text-[14px] leading-[1.6] text-white/80 sm:text-[15px]">
                          Track Hidayah Pro downloads, Google Play &amp; App
                          Store ratings, daily Azan engagement, and feedback
                          across{" "}
                          <span className="font-semibold text-[#F3DC8E]">
                            EN · UR · AR · PS
                          </span>
                          .
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-3 xl:items-end">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-white/85 tabular-nums">
                          <span>
                            Total Installs:{" "}
                            <strong className="text-white">
                              {formatCompactNumber(kpi.allTimeInstalls)}
                            </strong>
                          </span>
                          <span className="text-white/30">·</span>
                          <span>
                            Active Devices:{" "}
                            <strong className="text-white">
                              {formatCompactNumber(kpi.activeDeviceInstalls)}
                            </strong>
                          </span>
                          <span className="text-white/30">·</span>
                          <span>
                            Rating:{" "}
                            <strong className="text-[#F3DC8E]">
                              {kpi.avgRating.toFixed(2)} ★
                            </strong>
                          </span>
                          <span className="text-white/30">·</span>
                          <span>
                            Crash-Free:{" "}
                            <strong className="text-white">
                              {kpi.crashFreeRate}%
                            </strong>
                          </span>
                        </div>
                        {renderFilterPills(true)}
                      </div>
                    </div>
                  </section>

                  {/* 4 Primary KPI Cards */}
                  <section
                    aria-label="Key app metrics"
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
                  >
                    <article className="flex flex-col justify-between rounded-[20px] border border-[#C9D9CB] bg-[#DFE9E0] p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                      <div className="flex items-start justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#355146]">
                          Total Installs (All-Time)
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 text-[#0B4B37]">
                          <Download className="h-[18px] w-[18px]" />
                        </span>
                      </div>
                      <div className="mt-5">
                        <p className="text-[34px] font-extrabold leading-none tracking-tight text-[#0B4B37] tabular-nums">
                          {formatCompactNumber(kpi.allTimeInstalls)}
                        </p>
                        <div className="mt-3">
                          <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/75">
                            <div
                              className="h-full bg-[#0B4B37]"
                              style={{
                                width: `${platformFilter === "ios" ? 0 : platformFilter === "android" ? 100 : 64}%`,
                              }}
                            />
                            <div
                              className="h-full bg-[#C8A84E]"
                              style={{
                                width: `${platformFilter === "android" ? 0 : platformFilter === "ios" ? 100 : 36}%`,
                              }}
                            />
                          </div>
                          <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-[#355146] tabular-nums">
                            <span>
                              {platformFilter === "ios"
                                ? "App Store only"
                                : platformFilter === "android"
                                  ? "Google Play only"
                                  : "64% Play · 36% iOS"}
                            </span>
                            <span>{kpi.downloadsDelta}</span>
                          </div>
                        </div>
                      </div>
                    </article>

                    <article className="flex flex-col justify-between rounded-[20px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                      <div className="flex items-start justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                          Active Device Installs
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DFE9E0] text-[#0B4B37]">
                          <Smartphone className="h-[18px] w-[18px]" />
                        </span>
                      </div>
                      <div className="mt-5">
                        <p className="text-[34px] font-extrabold leading-none tracking-tight text-[#0B4B37] tabular-nums">
                          {formatCompactNumber(kpi.activeDeviceInstalls)}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#5F6A64] tabular-nums">
                          <span className="rounded-full bg-[#DFE9E0] px-2 py-0.5 font-bold text-[#0B4B37]">
                            {kpi.activeInstallRate}% kept
                          </span>
                          <span>
                            MAU: {formatCompactNumber(kpi.mau)}
                          </span>
                        </div>
                      </div>
                    </article>

                    <article className="flex flex-col justify-between rounded-[20px] border border-[#E5CE7E] bg-[#F3DC8E] p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                      <div className="flex items-start justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#4C3E14]">
                          Net Installs ({timeRange})
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/60 text-[#0B4B37]">
                          <TrendingUp className="h-[18px] w-[18px]" />
                        </span>
                      </div>
                      <div className="mt-5">
                        <p className="text-[34px] font-extrabold leading-none tracking-tight text-[#0B4B37] tabular-nums">
                          +{formatCompactNumber(kpi.netInstalls)}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-medium text-[#4C3E14] tabular-nums">
                          <span>
                            New: {formatCompactNumber(kpi.firstTimeInstalls)}
                          </span>
                          <span>·</span>
                          <span>
                            Lost: {formatCompactNumber(kpi.uninstalls)}
                          </span>
                        </div>
                      </div>
                    </article>

                    <article className="flex flex-col justify-between rounded-[20px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                      <div className="flex items-start justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                          Average Store Rating
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F3E8] text-[#C8A84E]">
                          <Star className="h-[18px] w-[18px] fill-[#C8A84E]" />
                        </span>
                      </div>
                      <div className="mt-5">
                        <p className="text-[34px] font-extrabold leading-none tracking-tight text-[#0B4B37] tabular-nums">
                          {kpi.avgRating.toFixed(2)}{" "}
                          <span className="text-[22px] text-[#C8A84E]">★</span>
                        </p>
                        <div className="mt-2.5 flex items-center gap-2 text-[12px] text-[#5F6A64] tabular-nums">
                          <span className="font-semibold text-[#0B4B37]">
                            42,680 ratings
                          </span>
                          <span>· {ratingBuckets[0]?.percentage ?? 94}% 5-star</span>
                        </div>
                      </div>
                    </article>
                  </section>

                  {/* Install Lifecycle Breakdown Strip (6 compact cards) */}
                  <section
                    aria-label="Install lifecycle metrics"
                    className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6"
                  >
                    <div className="rounded-2xl border border-[#EAE6DB] bg-white p-4 shadow-[0_4px_14px_rgba(11,75,55,0.03)]">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-[#5F6A64]">
                        <span>First-Time</span>
                        <Download className="h-3.5 w-3.5 text-[#0B4B37]" />
                      </div>
                      <p className="mt-2 text-[22px] font-extrabold text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.firstTimeInstalls)}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#0B4B37] tabular-nums">
                        {kpi.downloadsDelta} vs prior
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#EAE6DB] bg-white p-4 shadow-[0_4px_14px_rgba(11,75,55,0.03)]">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-[#5F6A64]">
                        <span>Reinstalls</span>
                        <RefreshCw className="h-3.5 w-3.5 text-[#4C8B74]" />
                      </div>
                      <p className="mt-2 text-[22px] font-extrabold text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.reinstalls)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5F6A64]">
                        Returning users
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#EAE6DB] bg-white p-4 shadow-[0_4px_14px_rgba(11,75,55,0.03)]">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-[#5F6A64]">
                        <span>App Updates</span>
                        <Layers className="h-3.5 w-3.5 text-[#C8A84E]" />
                      </div>
                      <p className="mt-2 text-[22px] font-extrabold text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.appUpdates)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5F6A64]">
                        v2.4.1 rollout
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#EAE6DB] bg-white p-4 shadow-[0_4px_14px_rgba(11,75,55,0.03)]">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-[#5F6A64]">
                        <span>Uninstalls</span>
                        <UserMinus className="h-3.5 w-3.5 text-[#C86D51]" />
                      </div>
                      <p className="mt-2 text-[22px] font-extrabold text-[#9E4A32] tabular-nums">
                        {formatCompactNumber(kpi.uninstalls)}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-[#0B4B37] tabular-nums">
                        <TrendingDown className="h-3 w-3" />
                        {kpi.uninstallDelta} lower
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#EAE6DB] bg-white p-4 shadow-[0_4px_14px_rgba(11,75,55,0.03)]">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-[#5F6A64]">
                        <span>Conversion</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#0B4B37]" />
                      </div>
                      <p className="mt-2 text-[22px] font-extrabold text-[#0B4B37] tabular-nums">
                        {kpi.conversionRate}%
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5F6A64]">
                        Views → installs
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#EAE6DB] bg-white p-4 shadow-[0_4px_14px_rgba(11,75,55,0.03)]">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-[#5F6A64]">
                        <span>Daily Active</span>
                        <Users className="h-3.5 w-3.5 text-[#0B4B37]" />
                      </div>
                      <p className="mt-2 text-[22px] font-extrabold text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.dau)}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#0B4B37] tabular-nums">
                        {kpi.dauDelta} · D30 {kpi.retentionD30}%
                      </p>
                    </div>
                  </section>

                  {/* 12-Col Analytics Row */}
                  <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-8">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            {chartMetric === "downloads"
                              ? "Installs Trend"
                              : chartMetric === "lifecycle"
                                ? "New Installs vs Uninstalls & Net Growth"
                                : "Active Users Trend"}
                          </h3>
                          <p className="text-[12.5px] text-[#5F6A64]">
                            {chartMetric === "downloads"
                              ? "Google Play vs App Store installs over the selected window"
                              : chartMetric === "lifecycle"
                                ? "Compare new installs, returning reinstalls, uninstalls, and net growth"
                                : "Daily returning worshippers opening Hidayah Pro"}
                          </p>
                        </div>

                        <div className="inline-flex flex-wrap rounded-full border border-[#EAE3D2] bg-[#F8F3E8] p-1">
                          {(
                            [
                              { id: "downloads", label: "Installs" },
                              { id: "lifecycle", label: "Net vs Uninstalls" },
                              { id: "active", label: "Active Users" },
                            ] as const
                          ).map((mode) => (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setChartMetric(mode.id)}
                              className={`rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                                chartMetric === mode.id
                                  ? "bg-[#0B4B37] text-white"
                                  : "text-[#4A5650] hover:text-[#0B4B37]"
                              }`}
                            >
                              {mode.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {chartMetric === "lifecycle" ? (
                        <InstallsVsUninstallsChart
                          data={chartData}
                          platformFilter={platformFilter}
                        />
                      ) : (
                        <DownloadsAreaChart
                          data={chartData}
                          platformFilter={platformFilter}
                          metricMode={chartMetric}
                        />
                      )}
                    </div>

                    <div className="flex flex-col justify-between rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-4">
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            Ratings Breakdown
                          </h3>
                          <button
                            type="button"
                            onClick={() => setActiveTab("reviews")}
                            className="text-[12px] font-semibold text-[#0B4B37] underline underline-offset-2 hover:opacity-75 cursor-pointer"
                          >
                            Reviews →
                          </button>
                        </div>
                        <div className="mt-4 flex items-end gap-3">
                          <span className="text-[40px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                            {kpi.avgRating.toFixed(2)}
                          </span>
                          <div className="pb-1">
                            <StarRow
                              rating={Math.round(kpi.avgRating)}
                              size={15}
                            />
                            <p className="mt-1 text-[11.5px] text-[#5F6A64] tabular-nums">
                              Based on 42,680 lifetime ratings
                            </p>
                          </div>
                        </div>

                        <div className="mt-5">
                          <RatingDistributionBars buckets={ratingBuckets} />
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#EAE6DB] pt-4">
                        <div className="rounded-xl bg-[#DFE9E0]/70 p-3">
                          <p className="text-[10.5px] font-bold uppercase tracking-wide text-[#45544E]">
                            Google Play
                          </p>
                          <p className="mt-1 text-[20px] font-extrabold text-[#0B4B37] tabular-nums">
                            {kpi.googlePlayRating.toFixed(1)} ★
                          </p>
                          <p className="text-[11px] text-[#45544E]">64% share</p>
                        </div>
                        <div className="rounded-xl bg-[#F2E5BA]/80 p-3">
                          <p className="text-[10.5px] font-bold uppercase tracking-wide text-[#5C4914]">
                            App Store
                          </p>
                          <p className="mt-1 text-[20px] font-extrabold text-[#0B4B37] tabular-nums">
                            {kpi.appStoreRating.toFixed(2)} ★
                          </p>
                          <p className="text-[11px] text-[#5C4914]">36% share</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 12-Col Acquisition, Languages & Live Pulse Row */}
                  <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Acquisition Channels */}
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-4">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            Install Acquisition Channels
                          </h3>
                          <p className="text-[12px] text-[#5F6A64]">
                            Where your 648.3K installs come from
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveTab("downloads")}
                          className="text-[11.5px] font-semibold text-[#0B4B37] hover:underline cursor-pointer"
                        >
                          Details →
                        </button>
                      </div>
                      <AcquisitionChannelsChart
                        channels={ACQUISITION_CHANNELS}
                        platformFilter={platformFilter}
                      />
                    </div>

                    {/* Languages & Top Regions */}
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-4">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            App Languages
                          </h3>
                          <p className="text-[12px] text-[#5F6A64]">
                            EN · UR · AR · PS preference split
                          </p>
                        </div>
                        <Globe2 className="h-5 w-5 text-[#0B4B37]" />
                      </div>
                      <LanguageDonutChart items={LANGUAGE_BREAKDOWN} />

                      <div className="mt-5 border-t border-[#EAE6DB] pt-4">
                        <div className="mb-2.5 flex items-center justify-between">
                          <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#5F6A64]">
                            Top Markets
                          </p>
                          <button
                            type="button"
                            onClick={() => setActiveTab("downloads")}
                            className="text-[11.5px] font-semibold text-[#0B4B37] hover:underline cursor-pointer"
                          >
                            All countries →
                          </button>
                        </div>
                        <div className="space-y-2">
                          {filteredRegions.slice(0, 3).map((region) => (
                            <div
                              key={region.code}
                              className="flex items-center justify-between rounded-xl bg-[#FDFBF6] px-3 py-2 text-[12.5px]"
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="inline-flex h-6 w-8 items-center justify-center rounded-md bg-[#EAE6DB] text-[10px] font-bold text-[#0B4B37]">
                                  {region.code}
                                </span>
                                <span className="font-semibold text-[#0B4B37]">
                                  {region.country}
                                </span>
                              </div>
                              <div className="flex items-center gap-2.5 tabular-nums">
                                <span className="text-[#5F6A64]">
                                  {formatCompactNumber(region.downloads)}
                                </span>
                                <span className="font-bold text-[#0B4B37]">
                                  {region.share}%
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Live Install & Rating Feed */}
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-4">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="relative flex h-2.5 w-2.5">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4C8B74] opacity-75" />
                              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0B4B37]" />
                            </span>
                            <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                              Live Activity Pulse
                            </h3>
                          </div>
                          <p className="text-[11.5px] text-[#5F6A64]">
                            Simulated installs, updates &amp; ratings stream
                          </p>
                        </div>

                        <div className="inline-flex rounded-full bg-[#F8F3E8] p-0.5 text-[11px] font-semibold">
                          {(["all", "installs", "ratings"] as const).map(
                            (tab) => (
                              <button
                                key={tab}
                                type="button"
                                onClick={() => setPulseFilter(tab)}
                                className={`rounded-full px-2.5 py-1 capitalize transition-colors cursor-pointer ${
                                  pulseFilter === tab
                                    ? "bg-[#0B4B37] text-white"
                                    : "text-[#4A5650] hover:text-[#0B4B37]"
                                }`}
                              >
                                {tab}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        {filteredPulseEvents.slice(0, 5).map((ev) => {
                          const iconWrap =
                            ev.type === "rating"
                              ? "bg-[#F3DC8E] text-[#0B4B37]"
                              : ev.type === "update"
                                ? "bg-[#F2E5BA] text-[#5C4914]"
                                : ev.type === "reinstall"
                                  ? "bg-[#EAE6DB] text-[#0B4B37]"
                                  : "bg-[#DFE9E0] text-[#0B4B37]";
                          return (
                            <div
                              key={ev.id}
                              className="flex items-start gap-3 rounded-2xl border border-[#EAE6DB] bg-[#FDFBF6] p-3"
                            >
                              <span
                                className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${iconWrap}`}
                              >
                                {ev.type === "rating" ? (
                                  <Star className="h-4 w-4 fill-[#C8A84E] text-[#0B4B37]" />
                                ) : ev.type === "update" ? (
                                  <Layers className="h-4 w-4" />
                                ) : ev.type === "reinstall" ? (
                                  <RefreshCw className="h-4 w-4" />
                                ) : (
                                  <Download className="h-4 w-4" />
                                )}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="truncate text-[12.5px] font-bold text-[#0B4B37]">
                                    {ev.title}
                                  </p>
                                  <span className="shrink-0 text-[10.5px] text-[#7A847E] tabular-nums">
                                    {ev.timeAgo}
                                  </span>
                                </div>
                                <p className="truncate text-[11.5px] text-[#45544E]">
                                  {ev.detail}
                                </p>
                                <div className="mt-1.5 flex items-center justify-between gap-2 text-[10.5px] text-[#5F6A64]">
                                  <span>
                                    {ev.location} · {ev.version}
                                  </span>
                                  <span className="font-semibold text-[#0B4B37]">
                                    {ev.platform === "android"
                                      ? "Play"
                                      : "iOS"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                        {filteredPulseEvents.length === 0 && (
                          <p className="rounded-xl bg-[#F8F3E8] p-4 text-center text-[12px] text-[#5F6A64]">
                            No recent events for this filter.
                          </p>
                        )}
                      </div>
                    </div>
                  </section>

                  {/* 12-Col Bottom Row: Top Features & Latest Reviews */}
                  <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Top Features */}
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-6">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            Top App Features
                          </h3>
                          <p className="text-[12px] text-[#5F6A64]">
                            Adoption rate across active installed devices
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveTab("engagement")}
                          className="text-[12px] font-semibold text-[#0B4B37] underline underline-offset-2 hover:opacity-75 cursor-pointer"
                        >
                          See all 9 →
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                        {FEATURE_USAGE.slice(0, 6).map((feat) => (
                          <div key={feat.name}>
                            <div className="flex items-center justify-between text-[12.5px]">
                              <span className="truncate font-semibold text-[#0B4B37]">
                                {feat.name}
                              </span>
                              <span className="ml-2 shrink-0 font-bold text-[#0B4B37] tabular-nums">
                                {feat.adoptionPct}%
                              </span>
                            </div>
                            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#EFECE3]">
                              <div
                                className="h-full rounded-full bg-[#0B4B37]"
                                style={{ width: `${feat.adoptionPct}%` }}
                              />
                            </div>
                            <p className="mt-1 flex items-center justify-between text-[10.5px] text-[#5F6A64] tabular-nums">
                              <span>
                                {formatCompactNumber(feat.dailySessions)}{" "}
                                daily sessions
                              </span>
                              <span className="font-semibold text-[#0B4B37]">
                                {feat.trend}
                              </span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Latest Reviews Preview */}
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-6">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            Latest Verified Reviews
                          </h3>
                          <p className="text-[12px] text-[#5F6A64]">
                            Recent ratings from Google Play &amp; App Store
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveTab("reviews")}
                          className="text-[12px] font-semibold text-[#0B4B37] underline underline-offset-2 hover:opacity-75 cursor-pointer"
                        >
                          View all →
                        </button>
                      </div>
                      <div className="space-y-3">
                        {filteredReviews.slice(0, 3).map((rev) => (
                          <article
                            key={rev.id}
                            className="rounded-2xl border border-[#EAE6DB] bg-[#FDFBF6] p-3.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-[12.5px] font-bold text-[#0B4B37]">
                                  {rev.author}
                                </p>
                                <p className="text-[11px] text-[#5F6A64]">
                                  {rev.location} · {rev.date}
                                </p>
                              </div>
                              <StarRow rating={rev.rating} size={12} />
                            </div>
                            <p className="mt-2 line-clamp-2 text-[12px] leading-[1.5] text-[#45544E]">
                              “{rev.comment}”
                            </p>
                            <div className="mt-2.5 flex items-center justify-between">
                              <PlatformBadge platform={rev.platform} />
                              <span className="text-[10.5px] font-semibold text-[#5F6A64]">
                                {rev.reply ? "Replied ✓" : rev.language}
                              </span>
                            </div>
                          </article>
                        ))}
                        {filteredReviews.length === 0 && (
                          <p className="rounded-xl bg-[#F8F3E8] p-4 text-center text-[12.5px] text-[#5F6A64]">
                            No reviews match your current search or platform
                            filter.
                          </p>
                        )}
                      </div>
                    </div>
                  </section>
                </>
              )}

              {/* ===================== INSTALLS & GROWTH ===================== */}
              {activeTab === "downloads" && (
                <>
                  {/* 6-Metric Install Lifecycle Row */}
                  <section className="grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-6">
                    <div className="rounded-[18px] border border-[#C9D9CB] bg-[#DFE9E0] p-4">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#355146]">
                        Total Installs
                      </p>
                      <p className="mt-2 text-[24px] font-extrabold text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.allTimeInstalls)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#355146]">
                        Cumulative lifetime
                      </p>
                    </div>
                    <div className="rounded-[18px] border border-[#EAE6DB] bg-white p-4">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                        Active Devices
                      </p>
                      <p className="mt-2 text-[24px] font-extrabold text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.activeDeviceInstalls)}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#0B4B37]">
                        {kpi.activeInstallRate}% still installed
                      </p>
                    </div>
                    <div className="rounded-[18px] border border-[#EAE6DB] bg-white p-4">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                        New Installs ({timeRange})
                      </p>
                      <p className="mt-2 text-[24px] font-extrabold text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.firstTimeInstalls)}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#0B4B37]">
                        {kpi.downloadsDelta} growth
                      </p>
                    </div>
                    <div className="rounded-[18px] border border-[#EAE6DB] bg-white p-4">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                        Reinstalls
                      </p>
                      <p className="mt-2 text-[24px] font-extrabold text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.reinstalls)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5F6A64]">
                        Returning devices
                      </p>
                    </div>
                    <div className="rounded-[18px] border border-[#EAE6DB] bg-white p-4">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                        Uninstalls
                      </p>
                      <p className="mt-2 text-[24px] font-extrabold text-[#9E4A32] tabular-nums">
                        {formatCompactNumber(kpi.uninstalls)}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#0B4B37]">
                        {kpi.uninstallDelta} vs prior
                      </p>
                    </div>
                    <div className="rounded-[18px] border border-[#E5CE7E] bg-[#F3DC8E] p-4">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#5C4914]">
                        Net Growth
                      </p>
                      <p className="mt-2 text-[24px] font-extrabold text-[#0B4B37] tabular-nums">
                        +{formatCompactNumber(kpi.netInstalls)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5C4914]">
                        {kpi.newInstallGrowth}
                      </p>
                    </div>
                  </section>

                  {/* Store Comparison Cards */}
                  <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <article className="rounded-[22px] border border-[#C9D9CB] bg-[#DFE9E0] p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#355146]">
                            Android Distribution
                          </p>
                          <h2 className="mt-1 text-[22px] font-extrabold text-[#0B4B37]">
                            Google Play Store
                          </h2>
                        </div>
                        <span className="rounded-full bg-[#0B4B37] px-3 py-1 text-[12px] font-bold text-[#F3DC8E] tabular-nums">
                          5.0 ★
                        </span>
                      </div>
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-xl bg-white/75 p-3">
                          <p className="text-[10px] text-[#45544E]">
                            Total Installs
                          </p>
                          <p className="mt-1 text-[18px] font-extrabold text-[#0B4B37] tabular-nums">
                            {formatCompactNumber(
                              KPI_DATA[timeRange].android.allTimeInstalls
                            )}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/75 p-3">
                          <p className="text-[10px] text-[#45544E]">
                            Active Devices
                          </p>
                          <p className="mt-1 text-[18px] font-extrabold text-[#0B4B37] tabular-nums">
                            {formatCompactNumber(
                              KPI_DATA[timeRange].android.activeDeviceInstalls
                            )}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/75 p-3">
                          <p className="text-[10px] text-[#45544E]">
                            Uninstalls ({timeRange})
                          </p>
                          <p className="mt-1 text-[18px] font-extrabold text-[#9E4A32] tabular-nums">
                            {formatCompactNumber(
                              KPI_DATA[timeRange].android.uninstalls
                            )}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/75 p-3">
                          <p className="text-[10px] text-[#45544E]">
                            Net ({timeRange})
                          </p>
                          <p className="mt-1 text-[18px] font-extrabold text-[#0B4B37] tabular-nums">
                            +{formatCompactNumber(
                              KPI_DATA[timeRange].android.netInstalls
                            )}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-[12px] text-[#355146] tabular-nums">
                        Conversion{" "}
                        <strong>
                          {KPI_DATA[timeRange].android.conversionRate}%
                        </strong>{" "}
                        · D30 retention{" "}
                        <strong>
                          {KPI_DATA[timeRange].android.retentionD30}%
                        </strong>{" "}
                        · v2.4.1 on <strong>84% of devices</strong>.
                      </p>
                    </article>

                    <article className="rounded-[22px] border border-[#E5CE7E] bg-[#F2E5BA] p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C4914]">
                            iOS Distribution
                          </p>
                          <h2 className="mt-1 text-[22px] font-extrabold text-[#0B4B37]">
                            Apple App Store
                          </h2>
                        </div>
                        <span className="rounded-full bg-[#0B4B37] px-3 py-1 text-[12px] font-bold text-[#F3DC8E] tabular-nums">
                          4.86 ★
                        </span>
                      </div>
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-xl bg-white/75 p-3">
                          <p className="text-[10px] text-[#5C4914]">
                            Total Installs
                          </p>
                          <p className="mt-1 text-[18px] font-extrabold text-[#0B4B37] tabular-nums">
                            {formatCompactNumber(
                              KPI_DATA[timeRange].ios.allTimeInstalls
                            )}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/75 p-3">
                          <p className="text-[10px] text-[#5C4914]">
                            Active Devices
                          </p>
                          <p className="mt-1 text-[18px] font-extrabold text-[#0B4B37] tabular-nums">
                            {formatCompactNumber(
                              KPI_DATA[timeRange].ios.activeDeviceInstalls
                            )}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/75 p-3">
                          <p className="text-[10px] text-[#5C4914]">
                            Uninstalls ({timeRange})
                          </p>
                          <p className="mt-1 text-[18px] font-extrabold text-[#9E4A32] tabular-nums">
                            {formatCompactNumber(
                              KPI_DATA[timeRange].ios.uninstalls
                            )}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/75 p-3">
                          <p className="text-[10px] text-[#5C4914]">
                            Net ({timeRange})
                          </p>
                          <p className="mt-1 text-[18px] font-extrabold text-[#0B4B37] tabular-nums">
                            +{formatCompactNumber(
                              KPI_DATA[timeRange].ios.netInstalls
                            )}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-[12px] text-[#5C4914] tabular-nums">
                        Conversion{" "}
                        <strong>
                          {KPI_DATA[timeRange].ios.conversionRate}%
                        </strong>{" "}
                        · D30 retention{" "}
                        <strong>
                          {KPI_DATA[timeRange].ios.retentionD30}%
                        </strong>{" "}
                        · v2.4.1 on <strong>89% of devices</strong>.
                      </p>
                    </article>
                  </section>

                  {/* Lifecycle Chart + Store Funnel */}
                  <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-7">
                      <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                        New Installs vs Uninstalls &amp; Net Growth ({timeRange})
                      </h3>
                      <p className="mb-4 text-[12.5px] text-[#5F6A64]">
                        Daily/period install balance including returning
                        reinstalls
                      </p>
                      <InstallsVsUninstallsChart
                        data={chartData}
                        platformFilter={platformFilter}
                      />
                    </div>

                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-5">
                      <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                        Store Conversion Funnel
                      </h3>
                      <p className="mb-5 text-[12.5px] text-[#5F6A64]">
                        From store discovery to retained daily worshippers
                      </p>
                      <div className="space-y-3.5">
                        {STORE_FUNNEL.map((stage, index) => {
                          const total =
                            platformFilter === "android"
                              ? stage.android
                              : platformFilter === "ios"
                                ? stage.ios
                                : stage.android + stage.ios;
                          const topTotal =
                            platformFilter === "android"
                              ? STORE_FUNNEL[0].android
                              : platformFilter === "ios"
                                ? STORE_FUNNEL[0].ios
                                : STORE_FUNNEL[0].android +
                                  STORE_FUNNEL[0].ios;
                          const pct = Math.round((total / topTotal) * 100);
                          return (
                            <div key={stage.stage}>
                              <div className="flex items-center justify-between text-[12.5px]">
                                <span className="font-semibold text-[#0B4B37]">
                                  {index + 1}. {stage.stage}
                                </span>
                                <span className="font-bold text-[#0B4B37] tabular-nums">
                                  {formatCompactNumber(total)}{" "}
                                  <span className="text-[11px] font-medium text-[#5F6A64]">
                                    ({pct}%)
                                  </span>
                                </span>
                              </div>
                              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#EFECE3]">
                                <div
                                  className="h-full rounded-full transition-all duration-500"
                                  style={{
                                    width: `${pct}%`,
                                    backgroundColor:
                                      index < 2
                                        ? "#0B4B37"
                                        : index === 2
                                          ? "#C8A84E"
                                          : "#4C8B74",
                                  }}
                                />
                              </div>
                              <p className="mt-1 text-[10.5px] text-[#5F6A64]">
                                {stage.note}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </section>

                  {/* Acquisition Channels + Retention Cohorts */}
                  <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-5">
                      <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                        Install Acquisition Channels
                      </h3>
                      <p className="mb-5 text-[12.5px] text-[#5F6A64]">
                        Organic search, website CTA, shares &amp; masjid QR
                        performance
                      </p>
                      <AcquisitionChannelsChart
                        channels={ACQUISITION_CHANNELS}
                        platformFilter={platformFilter}
                      />
                    </div>

                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-7">
                      <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                        Retention Cohort Matrix
                      </h3>
                      <p className="mb-4 text-[12.5px] text-[#5F6A64]">
                        Weekly install cohorts still returning after Day 1, 7,
                        14, 30 &amp; 60
                      </p>
                      <RetentionCohortGrid cohorts={RETENTION_COHORTS} />
                    </div>
                  </section>

                  {/* Top Countries & Cities Table */}
                  <section className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                          Top Countries &amp; Cities
                        </h3>
                        <p className="text-[12.5px] text-[#5F6A64]">
                          Lifetime installs, active devices, uninstall rate,
                          growth, and store rating
                        </p>
                      </div>
                      <span className="rounded-full bg-[#F8F3E8] px-3 py-1 text-[11.5px] font-semibold text-[#0B4B37] tabular-nums">
                        {filteredRegions.length} regions shown
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[820px] border-collapse text-left text-[13px]">
                        <thead className="border-b border-[#EAE6DB] bg-[#FDFBF6] text-[11px] uppercase tracking-[0.06em] text-[#5F6A64]">
                          <tr>
                            <th className="rounded-l-xl px-4 py-3 font-bold">
                              Country / Top Cities
                            </th>
                            <th className="px-4 py-3 font-bold">Language</th>
                            <th className="px-4 py-3 text-right font-bold">
                              Total Installs
                            </th>
                            <th className="px-4 py-3 text-right font-bold">
                              Active Devices
                            </th>
                            <th className="px-4 py-3 text-right font-bold">
                              Uninstall Rate
                            </th>
                            <th className="px-4 py-3 text-right font-bold">
                              Share
                            </th>
                            <th className="px-4 py-3 text-right font-bold">
                              Growth
                            </th>
                            <th className="rounded-r-xl px-4 py-3 text-right font-bold">
                              Avg Rating
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F0ECE2]">
                          {filteredRegions.map((region) => {
                            const val =
                              platformFilter === "android"
                                ? region.androidDownloads
                                : platformFilter === "ios"
                                  ? region.iosDownloads
                                  : region.downloads;
                            return (
                              <tr
                                key={region.code}
                                className="transition-colors hover:bg-[#FDFBF6]"
                              >
                                <td className="px-4 py-3.5">
                                  <div className="flex items-center gap-3">
                                    <span className="inline-flex h-8 w-10 items-center justify-center rounded-lg bg-[#DFE9E0] text-[11px] font-extrabold text-[#0B4B37]">
                                      {region.code}
                                    </span>
                                    <div>
                                      <p className="font-bold text-[#0B4B37]">
                                        {region.country}
                                      </p>
                                      <p className="text-[11.5px] text-[#5F6A64]">
                                        {region.topCity}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-4 py-3.5">
                                  <span className="rounded-full bg-[#F8F3E8] px-2.5 py-0.5 text-[11px] font-bold text-[#0B4B37]">
                                    {region.primaryLang}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5 text-right font-bold text-[#0B4B37] tabular-nums">
                                  {val.toLocaleString("en-US")}
                                </td>
                                <td className="px-4 py-3.5 text-right font-semibold text-[#45544E] tabular-nums">
                                  {region.activeDevices.toLocaleString("en-US")}
                                </td>
                                <td className="px-4 py-3.5 text-right font-semibold text-[#9E4A32] tabular-nums">
                                  {region.uninstallRate}
                                </td>
                                <td className="px-4 py-3.5 text-right text-[#45544E] tabular-nums">
                                  {region.share}%
                                </td>
                                <td className="px-4 py-3.5 text-right">
                                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#DFE9E0] px-2 py-0.5 text-[11.5px] font-bold text-[#0B4B37] tabular-nums">
                                    <ArrowUpRight className="h-3 w-3" />
                                    {region.growth}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5 text-right font-bold text-[#0B4B37] tabular-nums">
                                  {region.avgRating.toFixed(2)}{" "}
                                  <span className="text-[#C8A84E]">★</span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </>
              )}

              {/* ===================== RATINGS & REVIEWS ===================== */}
              {activeTab === "reviews" && (
                <>
                  {/* 4 Rating Summary Cards + Distribution */}
                  <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                      <div className="rounded-[20px] border border-[#C9D9CB] bg-[#DFE9E0] p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#355146]">
                          Overall Rating
                        </p>
                        <p className="mt-4 text-[34px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                          {kpi.avgRating.toFixed(2)}{" "}
                          <span className="text-[20px] text-[#C8A84E]">★</span>
                        </p>
                        <p className="mt-2 text-[12px] text-[#45544E]">
                          Weighted store average
                        </p>
                      </div>
                      <div className="rounded-[20px] border border-[#E5CE7E] bg-[#F3DC8E] p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C4914]">
                          5-Star Share
                        </p>
                        <p className="mt-4 text-[34px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                          {ratingBuckets[0]?.percentage ?? 94}%
                        </p>
                        <p className="mt-2 text-[12px] text-[#5C4914]">
                          Highest among free apps
                        </p>
                      </div>
                      <div className="rounded-[20px] border border-[#EAE6DB] bg-white p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                          Positive Sentiment
                        </p>
                        <p className="mt-4 text-[34px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                          97%
                        </p>
                        <p className="mt-2 text-[12px] text-[#5F6A64]">
                          Praise for no ads &amp; calm UI
                        </p>
                      </div>
                      <div className="rounded-[20px] border border-[#EAE6DB] bg-white p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                          Stratix Reply Rate
                        </p>
                        <p className="mt-4 text-[34px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                          {replyRate}%
                        </p>
                        <p className="mt-2 text-[12px] text-[#5F6A64] tabular-nums">
                          {repliedCount} of {reviews.length} visible replied
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-6">
                      <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                        Star Distribution
                      </h3>
                      <p className="mb-5 text-[12.5px] text-[#5F6A64]">
                        Across{" "}
                        {platformFilter === "all"
                          ? "Google Play & App Store"
                          : platformFilter === "android"
                            ? "Google Play"
                            : "App Store"}
                      </p>
                      <RatingDistributionBars buckets={ratingBuckets} />
                    </div>
                  </section>

                  {/* Review Filter Controls */}
                  <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EAE6DB] bg-white p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {(
                        [
                          { id: "all", label: "All Stars" },
                          { id: "5", label: "5 ★" },
                          { id: "4", label: "4 ★" },
                          { id: "low", label: "≤ 3 ★" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setStarFilter(opt.id)}
                          className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                            starFilter === opt.id
                              ? "bg-[#0B4B37] text-white"
                              : "bg-[#F8F3E8] text-[#4A5650] hover:text-[#0B4B37]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(["all", "EN", "UR", "AR", "PS"] as const).map((lng) => (
                        <button
                          key={lng}
                          type="button"
                          onClick={() => setLangFilter(lng)}
                          className={`rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors cursor-pointer ${
                            langFilter === lng
                              ? "bg-[#F3DC8E] text-[#0B4B37]"
                              : "border border-[#EAE6DB] bg-[#FDFBF6] text-[#4A5650] hover:text-[#0B4B37]"
                          }`}
                        >
                          {lng === "all" ? "All Lang" : lng}
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Reviews Feed with Reply Composer */}
                  <section className="space-y-4">
                    {filteredReviews.map((rev) => {
                      const isReplying = replyingToId === rev.id;
                      const isRtl =
                        rev.language === "UR" ||
                        rev.language === "AR" ||
                        rev.language === "PS";
                      return (
                        <article
                          key={rev.id}
                          className="rounded-[20px] border border-[#EAE6DB] bg-white p-5 shadow-[0_6px_22px_rgba(11,75,55,0.04)] sm:p-6"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE9E0] text-[13px] font-extrabold text-[#0B4B37]">
                                {rev.author
                                  .split(" ")
                                  .map((p) => p[0])
                                  .slice(0, 2)
                                  .join("")}
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4 className="text-[14px] font-bold text-[#0B4B37]">
                                    {rev.author}
                                  </h4>
                                  <PlatformBadge platform={rev.platform} />
                                  <span className="rounded-full bg-[#F8F3E8] px-2 py-0.5 text-[10.5px] font-bold text-[#0B4B37]">
                                    {rev.language}
                                  </span>
                                  <span className="text-[11px] text-[#5F6A64]">
                                    {rev.version}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-[11.5px] text-[#5F6A64]">
                                  {rev.location} · {rev.date}
                                </p>
                              </div>
                            </div>
                            <StarRow rating={rev.rating} size={15} />
                          </div>

                          <h5
                            dir={isRtl ? "rtl" : "ltr"}
                            className={`mt-3 text-[15px] font-bold text-[#0B4B37] ${
                              isRtl ? "font-arabic text-[18px]" : ""
                            }`}
                          >
                            {rev.title}
                          </h5>
                          <p
                            dir={isRtl ? "rtl" : "ltr"}
                            className={`mt-1.5 text-[13.5px] leading-[1.65] text-[#45544E] ${
                              isRtl ? "font-arabic text-[17px]" : ""
                            }`}
                          >
                            {rev.comment}
                          </p>

                          {/* Existing Reply */}
                          {rev.reply && (
                            <div className="mt-4 rounded-2xl border border-[#D4E1D6] bg-[#DFE9E0]/55 p-4">
                              <div className="flex items-center justify-between text-[11.5px]">
                                <span className="inline-flex items-center gap-1.5 font-bold text-[#0B4B37]">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Stratix Solutions replied
                                </span>
                                <span className="text-[#45544E]">
                                  {rev.reply.date}
                                </span>
                              </div>
                              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#2D3C36]">
                                {rev.reply.text}
                              </p>
                            </div>
                          )}

                          {/* Action Bar */}
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0ECE2] pt-3.5 text-[12px]">
                            <span className="inline-flex items-center gap-1.5 text-[#5F6A64] tabular-nums">
                              <ThumbsUp className="h-3.5 w-3.5" />
                              {rev.helpful} found this helpful
                            </span>

                            <button
                              type="button"
                              onClick={() => {
                                if (isReplying) {
                                  setReplyingToId(null);
                                  setReplyDraft("");
                                } else {
                                  setReplyingToId(rev.id);
                                  setReplyDraft(rev.reply?.text ?? "");
                                }
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B4B37]/25 bg-[#F8F3E8] px-3.5 py-1.5 font-semibold text-[#0B4B37] transition-colors hover:bg-[#0B4B37] hover:text-white cursor-pointer"
                            >
                              <MessageSquare className="h-3.5 w-3.5" />
                              {isReplying
                                ? "Cancel"
                                : rev.reply
                                  ? "Edit Reply"
                                  : "Reply"}
                            </button>
                          </div>

                          {/* Reply Composer */}
                          <AnimatePresence>
                            {isReplying && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-4 space-y-3 rounded-2xl border border-[#EAE3D2] bg-[#FDFBF6] p-4">
                                  <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#5F6A64]">
                                    Quick Templates
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {QUICK_REPLY_TEMPLATES.map((tpl, idx) => (
                                      <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setReplyDraft(tpl)}
                                        className="rounded-lg border border-[#EAE3D2] bg-white px-2.5 py-1.5 text-left text-[11px] font-medium text-[#0B4B37] transition-colors hover:bg-[#DFE9E0] cursor-pointer"
                                      >
                                        Template {idx + 1}:{" "}
                                        {tpl.slice(0, 38)}…
                                      </button>
                                    ))}
                                  </div>
                                  <textarea
                                    rows={3}
                                    value={replyDraft}
                                    onChange={(e) =>
                                      setReplyDraft(e.target.value)
                                    }
                                    placeholder="Write a calm, helpful reply as Stratix Solutions..."
                                    className="w-full rounded-xl border border-[#D8D3C6] bg-white p-3 text-[13px] text-[#0B4B37] placeholder:text-[#8A948E] focus:border-[#0B4B37] focus:outline-none"
                                  />
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handlePostReply(rev.id)}
                                      disabled={!replyDraft.trim()}
                                      className="inline-flex items-center gap-1.5 rounded-full bg-[#134A37] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#0C3829] disabled:opacity-45 cursor-pointer"
                                    >
                                      <Send className="h-3.5 w-3.5" />
                                      Post Reply (UI Preview)
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </article>
                      );
                    })}

                    {filteredReviews.length === 0 && (
                      <div className="rounded-[20px] border border-[#EAE6DB] bg-white p-10 text-center">
                        <p className="text-[15px] font-bold text-[#0B4B37]">
                          No reviews match your filters
                        </p>
                        <p className="mt-1 text-[13px] text-[#5F6A64]">
                          Try resetting the star, language, or search filter.
                        </p>
                      </div>
                    )}
                  </section>
                </>
              )}

              {/* ===================== USERS & ENGAGEMENT ===================== */}
              {activeTab === "engagement" && (
                <>
                  {/* DAU / WAU / MAU / Stickiness Strip */}
                  <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                    <div className="rounded-[20px] border border-[#C9D9CB] bg-[#DFE9E0] p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#355146]">
                        Daily Active (DAU)
                      </p>
                      <p className="mt-3 text-[30px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.dau)}
                      </p>
                      <p className="mt-2 text-[12px] font-semibold text-[#355146] tabular-nums">
                        {kpi.dauDelta} vs prior period
                      </p>
                    </div>
                    <div className="rounded-[20px] border border-[#EAE6DB] bg-white p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                        Weekly Active (WAU)
                      </p>
                      <p className="mt-3 text-[30px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.wau)}
                      </p>
                      <p className="mt-2 text-[12px] text-[#5F6A64] tabular-nums">
                        {kpi.sessionsPerUser} sessions / user / day
                      </p>
                    </div>
                    <div className="rounded-[20px] border border-[#E5CE7E] bg-[#F3DC8E] p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C4914]">
                        Monthly Active (MAU)
                      </p>
                      <p className="mt-3 text-[30px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                        {formatCompactNumber(kpi.mau)}
                      </p>
                      <p className="mt-2 text-[12px] text-[#5C4914] tabular-nums">
                        D30 retention: {kpi.retentionD30}%
                      </p>
                    </div>
                    <div className="rounded-[20px] border border-[#EAE6DB] bg-white p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5F6A64]">
                        Stickiness &amp; Session
                      </p>
                      <p className="mt-3 text-[30px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
                        {kpi.stickiness}%
                      </p>
                      <p className="mt-2 flex items-center gap-1.5 text-[12px] text-[#5F6A64] tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#0B4B37]" />
                        Avg session: {kpi.avgSessionMin} min
                      </p>
                    </div>
                  </section>

                  {/* Prayer Window Peak + Privacy-First Health */}
                  <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-8">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            Daily Prayer Window Activity
                          </h3>
                          <p className="text-[12.5px] text-[#5F6A64]">
                            Active sessions &amp; local Azan deliveries across
                            the five daily prayers
                          </p>
                        </div>
                        <span className="rounded-full bg-[#F3DC8E] px-3 py-1 text-[11px] font-bold text-[#0B4B37]">
                          Peak: Maghrib (6:22 PM)
                        </span>
                      </div>
                      <PrayerActivityBars items={PRAYER_PEAKS} />
                    </div>

                    <div className="emerald-surface flex flex-col justify-between rounded-[22px] p-6 text-white lg:col-span-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#F3DC8E]">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Privacy-First Architecture
                        </span>
                        <h3 className="mt-4 text-[22px] font-extrabold leading-tight">
                          Zero tracking SDKs. Zero ads.
                        </h3>
                        <p className="mt-2.5 text-[13px] leading-[1.6] text-white/80">
                          Tasbeeh counts, goals, bookmarks, and settings stay
                          exclusively on each user&apos;s device. Metrics shown
                          here are store-level &amp; illustrative UI preview
                          data.
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 tabular-nums">
                        <div>
                          <p className="text-[10px] uppercase tracking-wide text-white/65">
                            Crash-Free
                          </p>
                          <p className="mt-1 text-[19px] font-extrabold text-[#F3DC8E]">
                            {kpi.crashFreeRate}%
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wide text-white/65">
                            ANR Rate
                          </p>
                          <p className="mt-1 text-[19px] font-extrabold text-white">
                            {kpi.anrRate}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wide text-white/65">
                            Cold Start
                          </p>
                          <p className="mt-1 text-[19px] font-extrabold text-white">
                            0.42s
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 9-Module Deen Feature Usage Grid */}
                  <section>
                    <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <h3 className="text-[18px] font-extrabold text-[#0B4B37]">
                          Deen Modules Adoption
                        </h3>
                        <p className="text-[12.5px] text-[#5F6A64]">
                          Usage share across the 9 core modules inside Hidayah
                          Pro
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {FEATURE_USAGE.map((feat) => {
                        const toneClasses = {
                          mint: "bg-[#DFE9E0] border-[#C9D9CB]",
                          gold: "bg-[#F3DC8E] border-[#E5CE7E]",
                          sand: "bg-[#F2E5BA] border-[#E3D39F]",
                          white: "bg-white border-[#EAE6DB]",
                        }[feat.tone];

                        return (
                          <article
                            key={feat.name}
                            className={`rounded-[18px] border p-5 shadow-[0_6px_22px_rgba(11,75,55,0.04)] ${toneClasses}`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#45544E]">
                                  {feat.category}
                                </span>
                                <h4 className="mt-1 text-[16px] font-extrabold text-[#0B4B37]">
                                  {feat.name}
                                </h4>
                                <p className="text-[12px] text-[#45544E]">
                                  {feat.subtitle}
                                </p>
                              </div>
                              <span className="rounded-full bg-[#0B4B37] px-2.5 py-0.5 text-[11px] font-bold text-[#F3DC8E] tabular-nums">
                                {feat.trend}
                              </span>
                            </div>

                            <div className="mt-5">
                              <div className="flex items-center justify-between text-[12px] tabular-nums">
                                <span className="font-semibold text-[#0B4B37]">
                                  {feat.adoptionPct}% adoption
                                </span>
                                <span className="text-[#45544E]">
                                  {formatCompactNumber(feat.dailySessions)}{" "}
                                  sessions/day
                                </span>
                              </div>
                              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/70">
                                <div
                                  className="h-full rounded-full bg-[#0B4B37]"
                                  style={{ width: `${feat.adoptionPct}%` }}
                                />
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>

                  {/* Device, OS, Form Factors & App Size Health */}
                  <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)] lg:col-span-7">
                      <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                        Top Device Models
                      </h3>
                      <p className="mb-4 text-[12.5px] text-[#5F6A64]">
                        Active installed devices by hardware family &amp;
                        crash-free reliability
                      </p>
                      <div className="space-y-3">
                        {DEVICE_MODELS.map((dm) => (
                          <div
                            key={dm.model}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EAE6DB] bg-[#FDFBF6] px-4 py-3 text-[12.5px]"
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
                                  dm.platform === "android"
                                    ? "bg-[#DFE9E0] text-[#0B4B37]"
                                    : "bg-[#F2E5BA] text-[#5C4914]"
                                }`}
                              >
                                <Smartphone className="h-4 w-4" />
                              </span>
                              <div>
                                <p className="font-bold text-[#0B4B37]">
                                  {dm.model}
                                </p>
                                <p className="text-[11px] text-[#5F6A64]">
                                  {dm.os}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4 tabular-nums">
                              <span className="font-bold text-[#0B4B37]">
                                {formatCompactNumber(dm.devices)}
                              </span>
                              <span className="rounded-full bg-[#EAE6DB] px-2 py-0.5 text-[11px] font-bold text-[#0B4B37]">
                                {dm.share}%
                              </span>
                              <span className="hidden text-[11.5px] font-semibold text-[#45544E] sm:inline">
                                {dm.crashFree}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-5 lg:col-span-5">
                      {/* OS Split */}
                      <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                        <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                          OS Version Health
                        </h3>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                          {[
                            { os: "Android 14–15", share: "44%", health: "99.95%" },
                            { os: "Android 11–13", share: "19%", health: "99.89%" },
                            { os: "iOS 18", share: "27%", health: "99.97%" },
                            { os: "iOS 16–17", share: "10%", health: "99.94%" },
                          ].map((row) => (
                            <div
                              key={row.os}
                              className="rounded-2xl border border-[#EAE6DB] bg-[#FDFBF6] p-3.5 tabular-nums"
                            >
                              <p className="text-[11.5px] font-bold text-[#0B4B37]">
                                {row.os}
                              </p>
                              <p className="mt-1 text-[22px] font-extrabold text-[#0B4B37]">
                                {row.share}
                              </p>
                              <p className="text-[11px] text-[#5F6A64]">
                                Crash-free: {row.health}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Form Factor + Binary Size */}
                      <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                        <div className="flex items-center justify-between">
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            Form Factors &amp; App Size
                          </h3>
                          <TabletSmartphone className="h-4.5 w-4.5 text-[#0B4B37]" />
                        </div>
                        <div className="mt-4 space-y-3">
                          {FORM_FACTORS.map((ff) => (
                            <div key={ff.label}>
                              <div className="flex items-center justify-between text-[12.5px] tabular-nums">
                                <span className="font-semibold text-[#0B4B37]">
                                  {ff.label}
                                </span>
                                <span className="text-[#45544E]">
                                  <strong>{ff.share}%</strong> ·{" "}
                                  {formatCompactNumber(ff.devices)} ·{" "}
                                  {ff.avgSessionMin}m avg
                                </span>
                              </div>
                              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#EFECE3]">
                                <div
                                  className="h-full rounded-full bg-[#0B4B37]"
                                  style={{ width: `${ff.share}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#EAE6DB] pt-4 text-[12px] tabular-nums">
                          <div className="rounded-xl bg-[#DFE9E0]/65 p-3">
                            <p className="text-[10.5px] font-bold uppercase text-[#355146]">
                              Android APK/AAB
                            </p>
                            <p className="mt-1 text-[18px] font-extrabold text-[#0B4B37]">
                              28.4 MB
                            </p>
                          </div>
                          <div className="rounded-xl bg-[#F2E5BA]/75 p-3">
                            <p className="text-[10.5px] font-bold uppercase text-[#5C4914]">
                              iOS IPA Size
                            </p>
                            <p className="mt-1 text-[18px] font-extrabold text-[#0B4B37]">
                              34.1 MB
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}

              {/* ===================== RELEASES & FEEDBACK ===================== */}
              {activeTab === "releases" && (
                <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                  {/* Release & OTA Timeline */}
                  <div className="space-y-4 xl:col-span-5">
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                      <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                        Release &amp; EAS OTA Timeline
                      </h3>
                      <p className="mt-1 text-[12.5px] text-[#5F6A64]">
                        Store releases &amp; Expo over-the-air updates
                      </p>

                      <div className="mt-5 space-y-4">
                        {APP_RELEASES.map((rel) => (
                          <article
                            key={rel.version}
                            className={`rounded-2xl border p-4 ${
                              rel.status === "Live"
                                ? "border-[#C9D9CB] bg-[#DFE9E0]/60"
                                : "border-[#EAE6DB] bg-[#FDFBF6]"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="text-[16px] font-extrabold text-[#0B4B37] tabular-nums">
                                  {rel.version}
                                </span>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase ${
                                    rel.status === "Live"
                                      ? "bg-[#0B4B37] text-[#F3DC8E]"
                                      : "bg-[#EAE6DB] text-[#4A5650]"
                                  }`}
                                >
                                  {rel.status}
                                </span>
                              </div>
                              <span className="text-[11px] font-semibold text-[#45544E]">
                                {rel.otaBadge}
                              </span>
                            </div>

                            <p className="mt-1.5 text-[11.5px] text-[#5F6A64] tabular-nums">
                              {rel.date} · {rel.platforms} ·{" "}
                              {formatCompactNumber(rel.downloadsOnVersion)}{" "}
                              active · Crash-free {rel.crashFree}
                            </p>

                            <ul className="mt-3 list-disc space-y-1 pl-4 text-[12px] leading-[1.5] text-[#3B4B44]">
                              {rel.notes.map((note) => (
                                <li key={note}>{note}</li>
                              ))}
                            </ul>

                            <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-[#0B4B37] tabular-nums">
                              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/80">
                                <div
                                  className="h-full rounded-full bg-[#0B4B37]"
                                  style={{ width: `${rel.rolloutPct}%` }}
                                />
                              </div>
                              <span>{rel.rolloutPct}% rollout</span>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Support & Feature Requests */}
                  <div className="space-y-4 xl:col-span-7">
                    <div className="rounded-[22px] border border-[#EAE6DB] bg-white p-6 shadow-[0_6px_22px_rgba(11,75,55,0.05)]">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-[16px] font-extrabold text-[#0B4B37]">
                            Support &amp; Feature Requests
                          </h3>
                          <p className="text-[12.5px] text-[#5F6A64]">
                            Community inbox aligned with{" "}
                            <span className="font-semibold text-[#0B4B37]">
                              stratixsolutions2@gmail.com
                            </span>
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(["All", ...FEEDBACK_STATUSES] as const).map(
                            (st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => setFeedbackFilter(st)}
                                className={`rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                                  feedbackFilter === st
                                    ? "bg-[#0B4B37] text-white"
                                    : "bg-[#F8F3E8] text-[#4A5650] hover:text-[#0B4B37]"
                                }`}
                              >
                                {st}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
                        {/* Feedback List */}
                        <div className="space-y-2.5 lg:col-span-7">
                          {filteredFeedback.map((item) => {
                            const isSelected =
                              selectedFeedback?.id === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setSelectedFeedbackId(item.id)}
                                className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                                  isSelected
                                    ? "border-[#0B4B37] bg-[#F8F3E8]"
                                    : "border-[#EAE6DB] bg-[#FDFBF6] hover:border-[#C9D9CB]"
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <span className="text-[10.5px] font-bold uppercase tracking-wide text-[#5F6A64]">
                                    {item.category}
                                  </span>
                                  <StatusPill status={item.status} />
                                </div>
                                <h4 className="mt-1.5 text-[14px] font-bold text-[#0B4B37]">
                                  {item.subject}
                                </h4>
                                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#5F6A64]">
                                  <span>
                                    {item.userName} · {item.userLocation}
                                  </span>
                                  <span className="font-semibold text-[#0B4B37] tabular-nums">
                                    ▲ {item.votes} votes
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                          {filteredFeedback.length === 0 && (
                            <p className="rounded-xl bg-[#F8F3E8] p-6 text-center text-[12.5px] text-[#5F6A64]">
                              No feedback items in this filter.
                            </p>
                          )}
                        </div>

                        {/* Selected Detail Card */}
                        {selectedFeedback && (
                          <div className="flex flex-col justify-between rounded-2xl border border-[#D4E1D6] bg-[#DFE9E0]/50 p-5 lg:col-span-5">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#355146]">
                                  {selectedFeedback.id.toUpperCase()}
                                </span>
                                <StatusPill status={selectedFeedback.status} />
                              </div>
                              <h4 className="mt-3 text-[16px] font-extrabold leading-snug text-[#0B4B37]">
                                {selectedFeedback.subject}
                              </h4>
                              <div className="mt-2 flex flex-wrap items-center gap-2">
                                <PlatformBadge
                                  platform={selectedFeedback.platform}
                                />
                                <span className="text-[11px] text-[#45544E]">
                                  {selectedFeedback.version} ·{" "}
                                  {selectedFeedback.date}
                                </span>
                              </div>
                              <p className="mt-4 text-[13px] leading-[1.6] text-[#2D3C36]">
                                {selectedFeedback.message}
                              </p>
                            </div>

                            <div className="mt-6 border-t border-[#C4D3C6] pt-4">
                              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[#355146]">
                                Update Status (UI Preview)
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {FEEDBACK_STATUSES.map((st) => {
                                  const active = selectedFeedback.status === st;
                                  return (
                                    <button
                                      key={st}
                                      type="button"
                                      onClick={() =>
                                        handleUpdateFeedbackStatus(
                                          selectedFeedback.id,
                                          st
                                        )
                                      }
                                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                                        active
                                          ? "bg-[#0B4B37] text-[#F3DC8E]"
                                          : "border border-[#BBD0BD] bg-white text-[#0B4B37] hover:bg-[#0B4B37] hover:text-white"
                                      }`}
                                    >
                                      {st}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: STANDARD_EASE }}
            role="status"
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-[#D7B95D] bg-[#0B4B37] px-4 py-2.5 text-[12.5px] font-medium text-white shadow-xl"
          >
            <Check className="h-4 w-4 text-[#F3DC8E]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
