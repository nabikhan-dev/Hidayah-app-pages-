export type TimeRange = "7D" | "30D" | "90D" | "1Y";
export type PlatformFilter = "all" | "android" | "ios";
export type DashboardTab =
  | "overview"
  | "downloads"
  | "reviews"
  | "engagement"
  | "releases";
export type AppLanguage = "EN" | "UR" | "AR" | "PS";
export type FeedbackStatus = "Open" | "In Review" | "Planned" | "Resolved";

export interface KpiMetrics {
  totalDownloads: number;
  downloadsDelta: string;
  allTimeInstalls: number;
  activeDeviceInstalls: number;
  activeInstallRate: number;
  firstTimeInstalls: number;
  reinstalls: number;
  appUpdates: number;
  uninstalls: number;
  uninstallDelta: string;
  netInstalls: number;
  wau: number;
  mau: number;
  stickiness: number;
  anrRate: string;
  avgSessionMin: number;
  avgRating: number;
  googlePlayRating: number;
  appStoreRating: number;
  totalReviews: number;
  dau: number;
  dauDelta: string;
  retentionD30: number;
  azanSessions: number;
  sessionsPerUser: number;
  crashFreeRate: number;
  androidShare: number;
  iosShare: number;
  conversionRate: number;
  newInstallGrowth: string;
}

export interface DownloadSeriesPoint {
  label: string;
  android: number;
  ios: number;
  activeUsers: number;
  uninstalls: number;
  reinstalls: number;
  netInstalls: number;
}

export interface RatingBucket {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
  percentage: number;
}

export interface LanguageItem {
  code: AppLanguage;
  name: string;
  nativeLabel: string;
  share: number;
  users: number;
  color: string;
}

export interface RegionItem {
  country: string;
  code: string;
  topCity: string;
  downloads: number;
  androidDownloads: number;
  iosDownloads: number;
  activeDevices: number;
  uninstallRate: string;
  share: number;
  growth: string;
  primaryLang: AppLanguage;
  avgRating: number;
}

export interface AcquisitionChannel {
  id: string;
  name: string;
  subtitle: string;
  share: number;
  installs: number;
  androidInstalls: number;
  iosInstalls: number;
  conversionPct: number;
  trend: string;
  color: string;
}

export interface RetentionCohort {
  cohort: string;
  cohortSize: number;
  d1: number | null;
  d7: number | null;
  d14: number | null;
  d30: number | null;
  d60: number | null;
}

export interface LiveActivityEvent {
  id: string;
  type: "install" | "reinstall" | "update" | "rating";
  title: string;
  detail: string;
  location: string;
  platform: "android" | "ios";
  version: string;
  timeAgo: string;
}

export interface DeviceModelItem {
  model: string;
  platform: "android" | "ios";
  os: string;
  devices: number;
  share: number;
  crashFree: string;
}

export interface FormFactorItem {
  label: string;
  share: number;
  devices: number;
  avgSessionMin: number;
}

export interface FeatureUsageItem {
  name: string;
  subtitle: string;
  category: string;
  adoptionPct: number;
  dailySessions: number;
  trend: string;
  tone: "mint" | "gold" | "sand" | "white";
}

export interface PrayerPeakItem {
  name: "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";
  time: string;
  activeUsers: number;
  azanDeliveries: number;
  intensity: number;
}

export interface FunnelStage {
  stage: string;
  note: string;
  android: number;
  ios: number;
}

export interface AppReview {
  id: string;
  author: string;
  location: string;
  platform: "android" | "ios";
  rating: 5 | 4 | 3 | 2 | 1;
  language: AppLanguage;
  version: string;
  date: string;
  title: string;
  comment: string;
  helpful: number;
  reply?: {
    text: string;
    date: string;
  };
}

export interface AppRelease {
  version: string;
  status: "Live" | "Previous";
  platforms: string;
  rolloutPct: number;
  otaBadge: string;
  date: string;
  downloadsOnVersion: number;
  crashFree: string;
  notes: string[];
}

export interface FeedbackItem {
  id: string;
  subject: string;
  userName: string;
  userLocation: string;
  platform: "android" | "ios";
  version: string;
  category: "Feature Request" | "Support" | "Localization" | "Prayer Times";
  status: FeedbackStatus;
  date: string;
  message: string;
  votes: number;
}

export const KPI_DATA: Record<TimeRange, Record<PlatformFilter, KpiMetrics>> = {
  "7D": {
    all: {
      totalDownloads: 14820,
      downloadsDelta: "+14.2%",
      allTimeInstalls: 648300,
      activeDeviceInstalls: 412840,
      activeInstallRate: 63.7,
      firstTimeInstalls: 14820,
      reinstalls: 2140,
      appUpdates: 48620,
      uninstalls: 1680,
      uninstallDelta: "-4.2%",
      netInstalls: 15280,
      wau: 118400,
      mau: 248600,
      stickiness: 16.8,
      anrRate: "0.04%",
      avgSessionMin: 6.8,
      avgRating: 4.94,
      googlePlayRating: 5.0,
      appStoreRating: 4.86,
      totalReviews: 1284,
      dau: 41680,
      dauDelta: "+8.6%",
      retentionD30: 64.2,
      azanSessions: 186400,
      sessionsPerUser: 4.5,
      crashFreeRate: 99.94,
      androidShare: 62,
      iosShare: 38,
      conversionRate: 38.4,
      newInstallGrowth: "+1,940 / day",
    },
    android: {
      totalDownloads: 9190,
      downloadsDelta: "+15.8%",
      allTimeInstalls: 414910,
      activeDeviceInstalls: 258420,
      activeInstallRate: 62.3,
      firstTimeInstalls: 9190,
      reinstalls: 1390,
      appUpdates: 30420,
      uninstalls: 1120,
      uninstallDelta: "-3.8%",
      netInstalls: 9460,
      wau: 73900,
      mau: 156400,
      stickiness: 16.5,
      anrRate: "0.05%",
      avgSessionMin: 6.6,
      avgRating: 5.0,
      googlePlayRating: 5.0,
      appStoreRating: 4.86,
      totalReviews: 812,
      dau: 25840,
      dauDelta: "+9.4%",
      retentionD30: 62.8,
      azanSessions: 117200,
      sessionsPerUser: 4.5,
      crashFreeRate: 99.92,
      androidShare: 100,
      iosShare: 0,
      conversionRate: 41.2,
      newInstallGrowth: "+1,210 / day",
    },
    ios: {
      totalDownloads: 5630,
      downloadsDelta: "+11.7%",
      allTimeInstalls: 233390,
      activeDeviceInstalls: 154420,
      activeInstallRate: 66.2,
      firstTimeInstalls: 5630,
      reinstalls: 750,
      appUpdates: 18200,
      uninstalls: 560,
      uninstallDelta: "-5.1%",
      netInstalls: 5820,
      wau: 44500,
      mau: 92200,
      stickiness: 17.2,
      anrRate: "0.02%",
      avgSessionMin: 7.1,
      avgRating: 4.86,
      googlePlayRating: 5.0,
      appStoreRating: 4.86,
      totalReviews: 472,
      dau: 15840,
      dauDelta: "+7.3%",
      retentionD30: 66.5,
      azanSessions: 69200,
      sessionsPerUser: 4.4,
      crashFreeRate: 99.97,
      androidShare: 0,
      iosShare: 100,
      conversionRate: 34.8,
      newInstallGrowth: "+730 / day",
    },
  },
  "30D": {
    all: {
      totalDownloads: 62450,
      downloadsDelta: "+22.4%",
      allTimeInstalls: 648300,
      activeDeviceInstalls: 412840,
      activeInstallRate: 63.7,
      firstTimeInstalls: 62450,
      reinstalls: 8920,
      appUpdates: 194500,
      uninstalls: 6840,
      uninstallDelta: "-6.4%",
      netInstalls: 64530,
      wau: 126500,
      mau: 264200,
      stickiness: 17.0,
      anrRate: "0.04%",
      avgSessionMin: 6.8,
      avgRating: 4.94,
      googlePlayRating: 5.0,
      appStoreRating: 4.86,
      totalReviews: 4820,
      dau: 44920,
      dauDelta: "+12.1%",
      retentionD30: 65.8,
      azanSessions: 812500,
      sessionsPerUser: 4.6,
      crashFreeRate: 99.94,
      androidShare: 63,
      iosShare: 37,
      conversionRate: 39.1,
      newInstallGrowth: "+2,080 / day",
    },
    android: {
      totalDownloads: 39340,
      downloadsDelta: "+24.1%",
      allTimeInstalls: 414910,
      activeDeviceInstalls: 258420,
      activeInstallRate: 62.3,
      firstTimeInstalls: 39340,
      reinstalls: 5740,
      appUpdates: 122800,
      uninstalls: 4510,
      uninstallDelta: "-5.9%",
      netInstalls: 40570,
      wau: 79400,
      mau: 166500,
      stickiness: 17.0,
      anrRate: "0.05%",
      avgSessionMin: 6.7,
      avgRating: 5.0,
      googlePlayRating: 5.0,
      appStoreRating: 4.86,
      totalReviews: 3045,
      dau: 28300,
      dauDelta: "+13.2%",
      retentionD30: 64.1,
      azanSessions: 511900,
      sessionsPerUser: 4.6,
      crashFreeRate: 99.93,
      androidShare: 100,
      iosShare: 0,
      conversionRate: 41.8,
      newInstallGrowth: "+1,310 / day",
    },
    ios: {
      totalDownloads: 23110,
      downloadsDelta: "+19.6%",
      allTimeInstalls: 233390,
      activeDeviceInstalls: 154420,
      activeInstallRate: 66.2,
      firstTimeInstalls: 23110,
      reinstalls: 3180,
      appUpdates: 71700,
      uninstalls: 2330,
      uninstallDelta: "-7.2%",
      netInstalls: 23960,
      wau: 47100,
      mau: 97700,
      stickiness: 17.0,
      anrRate: "0.02%",
      avgSessionMin: 7.2,
      avgRating: 4.86,
      googlePlayRating: 5.0,
      appStoreRating: 4.86,
      totalReviews: 1775,
      dau: 16620,
      dauDelta: "+10.4%",
      retentionD30: 68.4,
      azanSessions: 300600,
      sessionsPerUser: 4.5,
      crashFreeRate: 99.96,
      androidShare: 0,
      iosShare: 100,
      conversionRate: 35.4,
      newInstallGrowth: "+770 / day",
    },
  },
  "90D": {
    all: {
      totalDownloads: 184900,
      downloadsDelta: "+31.8%",
      allTimeInstalls: 648300,
      activeDeviceInstalls: 412840,
      activeInstallRate: 63.7,
      firstTimeInstalls: 184900,
      reinstalls: 26480,
      appUpdates: 548200,
      uninstalls: 21340,
      uninstallDelta: "-8.1%",
      netInstalls: 190040,
      wau: 132800,
      mau: 278400,
      stickiness: 16.6,
      anrRate: "0.04%",
      avgSessionMin: 6.9,
      avgRating: 4.93,
      googlePlayRating: 5.0,
      appStoreRating: 4.85,
      totalReviews: 13410,
      dau: 46200,
      dauDelta: "+18.4%",
      retentionD30: 66.3,
      azanSessions: 2480000,
      sessionsPerUser: 4.7,
      crashFreeRate: 99.93,
      androidShare: 64,
      iosShare: 36,
      conversionRate: 39.6,
      newInstallGrowth: "+2,054 / day",
    },
    android: {
      totalDownloads: 118340,
      downloadsDelta: "+33.5%",
      allTimeInstalls: 414910,
      activeDeviceInstalls: 258420,
      activeInstallRate: 62.3,
      firstTimeInstalls: 118340,
      reinstalls: 17120,
      appUpdates: 351400,
      uninstalls: 14180,
      uninstallDelta: "-7.4%",
      netInstalls: 121280,
      wau: 84200,
      mau: 176800,
      stickiness: 16.7,
      anrRate: "0.05%",
      avgSessionMin: 6.8,
      avgRating: 5.0,
      googlePlayRating: 5.0,
      appStoreRating: 4.85,
      totalReviews: 8580,
      dau: 29568,
      dauDelta: "+19.1%",
      retentionD30: 64.9,
      azanSessions: 1587200,
      sessionsPerUser: 4.7,
      crashFreeRate: 99.91,
      androidShare: 100,
      iosShare: 0,
      conversionRate: 42.3,
      newInstallGrowth: "+1,314 / day",
    },
    ios: {
      totalDownloads: 66560,
      downloadsDelta: "+28.9%",
      allTimeInstalls: 233390,
      activeDeviceInstalls: 154420,
      activeInstallRate: 66.2,
      firstTimeInstalls: 66560,
      reinstalls: 9360,
      appUpdates: 196800,
      uninstalls: 7160,
      uninstallDelta: "-9.2%",
      netInstalls: 68760,
      wau: 48600,
      mau: 101600,
      stickiness: 16.4,
      anrRate: "0.02%",
      avgSessionMin: 7.3,
      avgRating: 4.85,
      googlePlayRating: 5.0,
      appStoreRating: 4.85,
      totalReviews: 4830,
      dau: 16632,
      dauDelta: "+16.8%",
      retentionD30: 68.7,
      azanSessions: 892800,
      sessionsPerUser: 4.6,
      crashFreeRate: 99.96,
      androidShare: 0,
      iosShare: 100,
      conversionRate: 35.9,
      newInstallGrowth: "+740 / day",
    },
  },
  "1Y": {
    all: {
      totalDownloads: 648300,
      downloadsDelta: "+118.4%",
      allTimeInstalls: 648300,
      activeDeviceInstalls: 412840,
      activeInstallRate: 63.7,
      firstTimeInstalls: 648300,
      reinstalls: 84200,
      appUpdates: 1842000,
      uninstalls: 74900,
      uninstallDelta: "-11.4%",
      netInstalls: 657600,
      wau: 146200,
      mau: 304800,
      stickiness: 17.2,
      anrRate: "0.04%",
      avgSessionMin: 7.0,
      avgRating: 4.92,
      googlePlayRating: 5.0,
      appStoreRating: 4.84,
      totalReviews: 42680,
      dau: 52400,
      dauDelta: "+46.2%",
      retentionD30: 67.1,
      azanSessions: 9420000,
      sessionsPerUser: 4.8,
      crashFreeRate: 99.91,
      androidShare: 64,
      iosShare: 36,
      conversionRate: 40.2,
      newInstallGrowth: "+1,776 / day",
    },
    android: {
      totalDownloads: 414910,
      downloadsDelta: "+124.2%",
      allTimeInstalls: 414910,
      activeDeviceInstalls: 258420,
      activeInstallRate: 62.3,
      firstTimeInstalls: 414910,
      reinstalls: 54800,
      appUpdates: 1184000,
      uninstalls: 49800,
      uninstallDelta: "-10.8%",
      netInstalls: 419910,
      wau: 93400,
      mau: 194200,
      stickiness: 17.3,
      anrRate: "0.05%",
      avgSessionMin: 6.8,
      avgRating: 5.0,
      googlePlayRating: 5.0,
      appStoreRating: 4.84,
      totalReviews: 27310,
      dau: 33536,
      dauDelta: "+48.6%",
      retentionD30: 65.4,
      azanSessions: 6028800,
      sessionsPerUser: 4.8,
      crashFreeRate: 99.89,
      androidShare: 100,
      iosShare: 0,
      conversionRate: 42.9,
      newInstallGrowth: "+1,136 / day",
    },
    ios: {
      totalDownloads: 233390,
      downloadsDelta: "+108.9%",
      allTimeInstalls: 233390,
      activeDeviceInstalls: 154420,
      activeInstallRate: 66.2,
      firstTimeInstalls: 233390,
      reinstalls: 29400,
      appUpdates: 658000,
      uninstalls: 25100,
      uninstallDelta: "-12.6%",
      netInstalls: 237690,
      wau: 52800,
      mau: 110600,
      stickiness: 17.1,
      anrRate: "0.02%",
      avgSessionMin: 7.4,
      avgRating: 4.84,
      googlePlayRating: 5.0,
      appStoreRating: 4.84,
      totalReviews: 15370,
      dau: 18864,
      dauDelta: "+42.1%",
      retentionD30: 69.8,
      azanSessions: 3391200,
      sessionsPerUser: 4.7,
      crashFreeRate: 99.95,
      androidShare: 0,
      iosShare: 100,
      conversionRate: 36.4,
      newInstallGrowth: "+640 / day",
    },
  },
};

export const DOWNLOAD_SERIES: Record<TimeRange, DownloadSeriesPoint[]> = {
  "7D": [
    { label: "Thu", android: 1180, ios: 710, activeUsers: 38200, uninstalls: 215, reinstalls: 268, netInstalls: 1943 },
    { label: "Fri", android: 1640, ios: 1020, activeUsers: 45100, uninstalls: 248, reinstalls: 362, netInstalls: 2774 },
    { label: "Sat", android: 1290, ios: 790, activeUsers: 41300, uninstalls: 236, reinstalls: 298, netInstalls: 2142 },
    { label: "Sun", android: 1210, ios: 740, activeUsers: 40600, uninstalls: 242, reinstalls: 284, netInstalls: 1992 },
    { label: "Mon", android: 1260, ios: 770, activeUsers: 41200, uninstalls: 251, reinstalls: 296, netInstalls: 2075 },
    { label: "Tue", android: 1290, ios: 780, activeUsers: 42150, uninstalls: 246, reinstalls: 312, netInstalls: 2136 },
    { label: "Wed", android: 1320, ios: 820, activeUsers: 43210, uninstalls: 242, reinstalls: 320, netInstalls: 2218 },
  ],
  "30D": [
    { label: "Wk 1", android: 3120, ios: 1840, activeUsers: 36400, uninstalls: 610, reinstalls: 740, netInstalls: 5090 },
    { label: "Wk 1+", android: 3480, ios: 2050, activeUsers: 37900, uninstalls: 640, reinstalls: 810, netInstalls: 5700 },
    { label: "Wk 2", android: 3610, ios: 2110, activeUsers: 39200, uninstalls: 660, reinstalls: 830, netInstalls: 5890 },
    { label: "Wk 2+", android: 3920, ios: 2290, activeUsers: 40800, uninstalls: 690, reinstalls: 880, netInstalls: 6400 },
    { label: "Wk 3", android: 3780, ios: 2210, activeUsers: 41500, uninstalls: 675, reinstalls: 860, netInstalls: 6175 },
    { label: "Wk 3+", android: 4140, ios: 2420, activeUsers: 42900, uninstalls: 705, reinstalls: 940, netInstalls: 6795 },
    { label: "Wk 4", android: 4260, ios: 2490, activeUsers: 43600, uninstalls: 715, reinstalls: 960, netInstalls: 6995 },
    { label: "Wk 4+", android: 4510, ios: 2630, activeUsers: 44400, uninstalls: 730, reinstalls: 990, netInstalls: 7400 },
    { label: "Dec 28", android: 4190, ios: 2480, activeUsers: 43900, uninstalls: 700, reinstalls: 940, netInstalls: 6910 },
    { label: "Dec 31", android: 4330, ios: 2590, activeUsers: 44920, uninstalls: 715, reinstalls: 970, netInstalls: 7175 },
  ],
  "90D": [
    { label: "Oct 1", android: 8120, ios: 4560, activeUsers: 33400, uninstalls: 1580, reinstalls: 1840, netInstalls: 12940 },
    { label: "Oct 9", android: 8480, ios: 4720, activeUsers: 34800, uninstalls: 1620, reinstalls: 1920, netInstalls: 13500 },
    { label: "Oct 17", android: 8910, ios: 5010, activeUsers: 36100, uninstalls: 1690, reinstalls: 2040, netInstalls: 14270 },
    { label: "Oct 25", android: 9320, ios: 5190, activeUsers: 37900, uninstalls: 1740, reinstalls: 2110, netInstalls: 14880 },
    { label: "Nov 2", android: 9640, ios: 5410, activeUsers: 39200, uninstalls: 1760, reinstalls: 2180, netInstalls: 15470 },
    { label: "Nov 10", android: 9980, ios: 5620, activeUsers: 40500, uninstalls: 1800, reinstalls: 2240, netInstalls: 16040 },
    { label: "Nov 18", android: 10290, ios: 5790, activeUsers: 41900, uninstalls: 1840, reinstalls: 2290, netInstalls: 16530 },
    { label: "Nov 26", android: 10540, ios: 5930, activeUsers: 42800, uninstalls: 1860, reinstalls: 2320, netInstalls: 16930 },
    { label: "Dec 4", android: 10720, ios: 6040, activeUsers: 43700, uninstalls: 1880, reinstalls: 2360, netInstalls: 17240 },
    { label: "Dec 12", android: 10910, ios: 6180, activeUsers: 44800, uninstalls: 1910, reinstalls: 2410, netInstalls: 17590 },
    { label: "Dec 20", android: 10680, ios: 6020, activeUsers: 45400, uninstalls: 1820, reinstalls: 2370, netInstalls: 17250 },
    { label: "Dec 31", android: 10750, ios: 6090, activeUsers: 46200, uninstalls: 1840, reinstalls: 2400, netInstalls: 17400 },
  ],
  "1Y": [
    { label: "Jan", android: 22400, ios: 12100, activeUsers: 28200, uninstalls: 4280, reinstalls: 4620, netInstalls: 34840 },
    { label: "Feb", android: 26800, ios: 14600, activeUsers: 31400, uninstalls: 4860, reinstalls: 5410, netInstalls: 41950 },
    { label: "Mar", android: 44200, ios: 25800, activeUsers: 48600, uninstalls: 7620, reinstalls: 9840, netInstalls: 72220 },
    { label: "Apr", android: 38600, ios: 21900, activeUsers: 44200, uninstalls: 7140, reinstalls: 8420, netInstalls: 61780 },
    { label: "May", android: 30400, ios: 17100, activeUsers: 38900, uninstalls: 5980, reinstalls: 6410, netInstalls: 47930 },
    { label: "Jun", android: 34900, ios: 19600, activeUsers: 41800, uninstalls: 6340, reinstalls: 7120, netInstalls: 55280 },
    { label: "Jul", android: 32100, ios: 18000, activeUsers: 40200, uninstalls: 6120, reinstalls: 6580, netInstalls: 50560 },
    { label: "Aug", android: 33800, ios: 18900, activeUsers: 42600, uninstalls: 6280, reinstalls: 6890, netInstalls: 53310 },
    { label: "Sep", android: 35600, ios: 19800, activeUsers: 44900, uninstalls: 6410, reinstalls: 7040, netInstalls: 56030 },
    { label: "Oct", android: 37200, ios: 20700, activeUsers: 47200, uninstalls: 6520, reinstalls: 7210, netInstalls: 58590 },
    { label: "Nov", android: 38900, ios: 21900, activeUsers: 49800, uninstalls: 6640, reinstalls: 7290, netInstalls: 61450 },
    { label: "Dec", android: 40010, ios: 22990, activeUsers: 52400, uninstalls: 6710, reinstalls: 7370, netInstalls: 63660 },
  ],
};

export const RATING_DISTRIBUTION: Record<PlatformFilter, RatingBucket[]> = {
  all: [
    { stars: 5, count: 40120, percentage: 94 },
    { stars: 4, count: 1707, percentage: 4 },
    { stars: 3, count: 427, percentage: 1 },
    { stars: 2, count: 213, percentage: 0.5 },
    { stars: 1, count: 213, percentage: 0.5 },
  ],
  android: [
    { stars: 5, count: 26491, percentage: 97 },
    { stars: 4, count: 546, percentage: 2 },
    { stars: 3, count: 164, percentage: 0.6 },
    { stars: 2, count: 55, percentage: 0.2 },
    { stars: 1, count: 54, percentage: 0.2 },
  ],
  ios: [
    { stars: 5, count: 13629, percentage: 89 },
    { stars: 4, count: 1161, percentage: 7.5 },
    { stars: 3, count: 263, percentage: 1.7 },
    { stars: 2, count: 158, percentage: 1 },
    { stars: 1, count: 159, percentage: 0.8 },
  ],
};

export const LANGUAGE_BREAKDOWN: LanguageItem[] = [
  {
    code: "EN",
    name: "English",
    nativeLabel: "English",
    share: 46,
    users: 298218,
    color: "#0B4B37",
  },
  {
    code: "UR",
    name: "Urdu",
    nativeLabel: "اردو",
    share: 31,
    users: 200973,
    color: "#C8A84E",
  },
  {
    code: "AR",
    name: "Arabic",
    nativeLabel: "العربية",
    share: 15,
    users: 97245,
    color: "#4C8B74",
  },
  {
    code: "PS",
    name: "Pashto",
    nativeLabel: "پښتو",
    share: 8,
    users: 51864,
    color: "#E5C56B",
  },
];

export const TOP_REGIONS: RegionItem[] = [
  {
    country: "Pakistan",
    code: "PK",
    topCity: "Karachi · Lahore · Islamabad",
    downloads: 226905,
    androidDownloads: 158833,
    iosDownloads: 68072,
    activeDevices: 148240,
    uninstallRate: "10.8%",
    share: 35,
    growth: "+28.4%",
    primaryLang: "UR",
    avgRating: 4.97,
  },
  {
    country: "United Kingdom",
    code: "GB",
    topCity: "London · Birmingham · Bradford",
    downloads: 97245,
    androidDownloads: 48622,
    iosDownloads: 48623,
    activeDevices: 63210,
    uninstallRate: "11.2%",
    share: 15,
    growth: "+24.1%",
    primaryLang: "EN",
    avgRating: 4.93,
  },
  {
    country: "United Arab Emirates",
    code: "AE",
    topCity: "Dubai · Abu Dhabi · Sharjah",
    downloads: 84279,
    androidDownloads: 45511,
    iosDownloads: 38768,
    activeDevices: 55620,
    uninstallRate: "9.8%",
    share: 13,
    growth: "+19.7%",
    primaryLang: "AR",
    avgRating: 4.94,
  },
  {
    country: "Saudi Arabia",
    code: "SA",
    topCity: "Riyadh · Jeddah · Makkah",
    downloads: 64830,
    androidDownloads: 41491,
    iosDownloads: 23339,
    activeDevices: 42140,
    uninstallRate: "10.4%",
    share: 10,
    growth: "+31.2%",
    primaryLang: "AR",
    avgRating: 4.95,
  },
  {
    country: "United States",
    code: "US",
    topCity: "Houston · Chicago · New York",
    downloads: 58347,
    androidDownloads: 26256,
    iosDownloads: 32091,
    activeDevices: 36760,
    uninstallRate: "12.6%",
    share: 9,
    growth: "+21.5%",
    primaryLang: "EN",
    avgRating: 4.91,
  },
  {
    country: "Canada",
    code: "CA",
    topCity: "Toronto · Mississauga · Calgary",
    downloads: 38898,
    androidDownloads: 19449,
    iosDownloads: 19449,
    activeDevices: 24510,
    uninstallRate: "11.9%",
    share: 6,
    growth: "+18.9%",
    primaryLang: "EN",
    avgRating: 4.92,
  },
  {
    country: "India",
    code: "IN",
    topCity: "Hyderabad · Lucknow · Mumbai",
    downloads: 45381,
    androidDownloads: 38574,
    iosDownloads: 6807,
    activeDevices: 23600,
    uninstallRate: "14.1%",
    share: 7,
    growth: "+26.3%",
    primaryLang: "UR",
    avgRating: 4.96,
  },
  {
    country: "Germany",
    code: "DE",
    topCity: "Berlin · Frankfurt · Munich",
    downloads: 32415,
    androidDownloads: 19449,
    iosDownloads: 12966,
    activeDevices: 18760,
    uninstallRate: "12.3%",
    share: 5,
    growth: "+15.4%",
    primaryLang: "EN",
    avgRating: 4.89,
  },
];

export const ACQUISITION_CHANNELS: AcquisitionChannel[] = [
  {
    id: "search",
    name: "Store Search",
    subtitle: "Google Play & App Store keywords",
    share: 48,
    installs: 311184,
    androidInstalls: 202270,
    iosInstalls: 108914,
    conversionPct: 44.2,
    trend: "+18%",
    color: "#0B4B37",
  },
  {
    id: "website",
    name: "Direct & Website",
    subtitle: "Hidayah-app-pages- landing CTA",
    share: 19,
    installs: 123177,
    androidInstalls: 73906,
    iosInstalls: 49271,
    conversionPct: 52.8,
    trend: "+31%",
    color: "#C8A84E",
  },
  {
    id: "whatsapp",
    name: "WhatsApp & Family Shares",
    subtitle: "Organic friend & community links",
    share: 16,
    installs: 103728,
    androidInstalls: 68460,
    iosInstalls: 35268,
    conversionPct: 61.4,
    trend: "+26%",
    color: "#4C8B74",
  },
  {
    id: "browse",
    name: "Store Browse & Categories",
    subtitle: "Lifestyle & Religion charts",
    share: 11,
    installs: 71313,
    androidInstalls: 44214,
    iosInstalls: 27099,
    conversionPct: 29.6,
    trend: "+12%",
    color: "#89A996",
  },
  {
    id: "masjid-qr",
    name: "Masjid & Community QR",
    subtitle: "Printed posters & local Imam shares",
    share: 6,
    installs: 38898,
    androidInstalls: 26060,
    iosInstalls: 12838,
    conversionPct: 58.1,
    trend: "+42%",
    color: "#E5C56B",
  },
];

export const RETENTION_COHORTS: RetentionCohort[] = [
  { cohort: "Nov 24", cohortSize: 13840, d1: 86, d7: 74, d14: 69, d30: 64, d60: 58 },
  { cohort: "Dec 01", cohortSize: 14620, d1: 87, d7: 75, d14: 70, d30: 66, d60: null },
  { cohort: "Dec 08", cohortSize: 15290, d1: 88, d7: 76, d14: 72, d30: null, d60: null },
  { cohort: "Dec 15", cohortSize: 16110, d1: 89, d7: 78, d14: 73, d30: null, d60: null },
  { cohort: "Dec 22", cohortSize: 16840, d1: 90, d7: 79, d14: null, d30: null, d60: null },
];

export const LIVE_ACTIVITY_FEED: LiveActivityEvent[] = [
  {
    id: "ev-1",
    type: "install",
    title: "New first-time install",
    detail: "Enabled Azan for all 5 prayers",
    location: "Karachi, PK",
    platform: "android",
    version: "v2.4.1",
    timeAgo: "2m ago",
  },
  {
    id: "ev-2",
    type: "rating",
    title: "Rated 5 stars ★",
    detail: "“Calmest Islamic app with zero ads”",
    location: "Birmingham, GB",
    platform: "ios",
    version: "v2.4.1",
    timeAgo: "6m ago",
  },
  {
    id: "ev-3",
    type: "install",
    title: "New first-time install",
    detail: "From Hidayah website link",
    location: "Dubai, AE",
    platform: "ios",
    version: "v2.4.1",
    timeAgo: "11m ago",
  },
  {
    id: "ev-4",
    type: "update",
    title: "Updated to v2.4.1",
    detail: "EAS OTA bundle applied cleanly",
    location: "Lahore, PK",
    platform: "android",
    version: "v2.4.1",
    timeAgo: "16m ago",
  },
  {
    id: "ev-5",
    type: "reinstall",
    title: "Returning user reinstall",
    detail: "New device setup · Urdu selected",
    location: "Riyadh, SA",
    platform: "android",
    version: "v2.4.1",
    timeAgo: "24m ago",
  },
  {
    id: "ev-6",
    type: "rating",
    title: "Rated 5 stars ★",
    detail: "“Tasbih counter & Qibla are spot on”",
    location: "Toronto, CA",
    platform: "ios",
    version: "v2.4.1",
    timeAgo: "31m ago",
  },
  {
    id: "ev-7",
    type: "install",
    title: "New first-time install",
    detail: "Via WhatsApp family share link",
    location: "Houston, US",
    platform: "android",
    version: "v2.4.1",
    timeAgo: "38m ago",
  },
  {
    id: "ev-8",
    type: "update",
    title: "Updated to v2.4.1",
    detail: "From v2.4.0 via App Store",
    location: "London, GB",
    platform: "ios",
    version: "v2.4.1",
    timeAgo: "45m ago",
  },
];

export const FORM_FACTORS: FormFactorItem[] = [
  { label: "Smartphones", share: 91, devices: 375684, avgSessionMin: 6.7 },
  { label: "Tablets & iPads", share: 9, devices: 37156, avgSessionMin: 9.4 },
];

export const DEVICE_MODELS: DeviceModelItem[] = [
  { model: "Samsung Galaxy A54 / A55", platform: "android", os: "Android 14–15", devices: 46200, share: 11.2, crashFree: "99.94%" },
  { model: "iPhone 15 / 16 Series", platform: "ios", os: "iOS 18", devices: 44800, share: 10.9, crashFree: "99.98%" },
  { model: "iPhone 13 / 14 Series", platform: "ios", os: "iOS 17–18", devices: 39400, share: 9.5, crashFree: "99.96%" },
  { model: "Redmi Note 12 / 13", platform: "android", os: "Android 13–14", devices: 34100, share: 8.3, crashFree: "99.90%" },
  { model: "Samsung Galaxy S23 / S24", platform: "android", os: "Android 14–15", devices: 29800, share: 7.2, crashFree: "99.97%" },
  { model: "Infinix / Tecno Series", platform: "android", os: "Android 12–14", devices: 24900, share: 6.0, crashFree: "99.87%" },
];

export const FEATURE_USAGE: FeatureUsageItem[] = [
  {
    name: "Quran & Tafseer",
    subtitle: "Read, recite & understand",
    category: "Core Worship",
    adoptionPct: 84,
    dailySessions: 38420,
    trend: "+16%",
    tone: "mint",
  },
  {
    name: "Prayer Times & Azan",
    subtitle: "Live countdown & Fard/Nafl alarms",
    category: "Daily Prayers",
    adoptionPct: 96,
    dailySessions: 52180,
    trend: "+19%",
    tone: "gold",
  },
  {
    name: "Qibla Compass",
    subtitle: "Kaaba direction & distance",
    category: "Navigation",
    adoptionPct: 72,
    dailySessions: 19450,
    trend: "+11%",
    tone: "mint",
  },
  {
    name: "Tasbih & Azkar",
    subtitle: "Daily Dhikr goals & history",
    category: "Remembrance",
    adoptionPct: 68,
    dailySessions: 27940,
    trend: "+22%",
    tone: "sand",
  },
  {
    name: "Wudu & Salah Guides",
    subtitle: "Illustrated step-by-step",
    category: "Learning",
    adoptionPct: 54,
    dailySessions: 12360,
    trend: "+14%",
    tone: "mint",
  },
  {
    name: "Hajj & Umrah",
    subtitle: "Complete ritual guidance",
    category: "Journeys",
    adoptionPct: 38,
    dailySessions: 6820,
    trend: "+9%",
    tone: "white",
  },
  {
    name: "Masjids Finder",
    subtitle: "Nearby mosques via OSM",
    category: "Community",
    adoptionPct: 49,
    dailySessions: 10940,
    trend: "+13%",
    tone: "gold",
  },
  {
    name: "Hijri Calendar",
    subtitle: "Islamic dates & events",
    category: "Schedule",
    adoptionPct: 61,
    dailySessions: 15210,
    trend: "+8%",
    tone: "mint",
  },
  {
    name: "Zakat, Seerat & Kids",
    subtitle: "Calculator, Baby Names & Kitab",
    category: "Family",
    adoptionPct: 44,
    dailySessions: 9480,
    trend: "+17%",
    tone: "sand",
  },
];

export const PRAYER_PEAKS: PrayerPeakItem[] = [
  {
    name: "Fajr",
    time: "4:18 AM",
    activeUsers: 29400,
    azanDeliveries: 46800,
    intensity: 76,
  },
  {
    name: "Dhuhr",
    time: "12:02 PM",
    activeUsers: 33200,
    azanDeliveries: 49200,
    intensity: 84,
  },
  {
    name: "Asr",
    time: "4:35 PM",
    activeUsers: 31850,
    azanDeliveries: 47900,
    intensity: 79,
  },
  {
    name: "Maghrib",
    time: "6:22 PM",
    activeUsers: 41680,
    azanDeliveries: 54100,
    intensity: 100,
  },
  {
    name: "Isha",
    time: "7:45 PM",
    activeUsers: 36920,
    azanDeliveries: 50400,
    intensity: 91,
  },
];

export const STORE_FUNNEL: FunnelStage[] = [
  {
    stage: "Store Listing Views",
    note: "Search & direct referral impressions",
    android: 94100,
    ios: 65200,
  },
  {
    stage: "Product Page Taps",
    note: "High-intent users inspecting screenshots",
    android: 56200,
    ios: 38900,
  },
  {
    stage: "First-Time Installs",
    note: "Completed download & first launch",
    android: 39340,
    ios: 23110,
  },
  {
    stage: "Day-1 Active Users",
    note: "Enabled prayer times or Qibla",
    android: 33830,
    ios: 20330,
  },
  {
    stage: "Day-30 Retained",
    note: "Still receiving daily Azan alarms",
    android: 25210,
    ios: 15800,
  },
];

export const INITIAL_REVIEWS: AppReview[] = [
  {
    id: "rev-1",
    author: "Ayesha Siddiqui",
    location: "Lahore, PK",
    platform: "android",
    rating: 5,
    language: "EN",
    version: "v2.4.1",
    date: "Dec 30, 2026",
    title: "Calmest Islamic app with zero ads",
    comment:
      "Finally an app that does not interrupt prayer times or Duas with loud ads. The step-by-step Wudu and Salah guides with Urdu next to Arabic helped my younger siblings learn properly.",
    helpful: 48,
    reply: {
      text: "JazakAllah Khair Ayesha! Keeping Hidayah Pro calm, free, and ad-free is our core promise.",
      date: "Dec 30, 2026",
    },
  },
  {
    id: "rev-2",
    author: "Imran Qureshi",
    location: "Birmingham, GB",
    platform: "ios",
    rating: 5,
    language: "EN",
    version: "v2.4.1",
    date: "Dec 29, 2026",
    title: "Individual Azan alarms work reliably",
    comment:
      "Love being able to pick a gentle alarm for Fajr and a different Azan for Maghrib. Qibla compass matched our local masjid direction immediately.",
    helpful: 31,
  },
  {
    id: "rev-3",
    author: "Bilal Ahmed",
    location: "Karachi, PK",
    platform: "android",
    rating: 5,
    language: "UR",
    version: "v2.4.1",
    date: "Dec 28, 2026",
    title: "بہترین اور صاف ایپ",
    comment:
      "تسبیح کاؤنٹر اور نماز کے اوقات بہت درست ہیں۔ اردو ترجمہ ساتھ ہونے کی وجہ سے دعائیں اور اذکار پڑھنا بہت آسان ہو گیا ہے۔",
    helpful: 27,
  },
  {
    id: "rev-4",
    author: "Fatima Al-Zahra",
    location: "Dubai, AE",
    platform: "ios",
    rating: 5,
    language: "AR",
    version: "v2.4.0",
    date: "Dec 26, 2026",
    title: "تصميم هادئ ومريح للعين",
    comment:
      "أعجبني جداً عدم وجود إعلانات أو تتبع. اتجاه القبلة دقيق، وتلاوة القرآن واضحة جداً. جزاكم الله خيراً.",
    helpful: 22,
    reply: {
      text: "وإياكم! شكراً لتقييمك الجميل ودعمك لتطبيق Hidayah Pro.",
      date: "Dec 27, 2026",
    },
  },
  {
    id: "rev-5",
    author: "Zeeshan Afridi",
    location: "Peshawar, PK",
    platform: "android",
    rating: 4,
    language: "PS",
    version: "v2.4.1",
    date: "Dec 25, 2026",
    title: "پښتو ژبه ډیره ښه ده",
    comment:
      "په پښتو ژبه کې د هدايت پرو اضافه کول ډیر ګټور دي. هیله ده چې نور دعاګانې هم په راتلونکي اپډیټ کې اضافه شي.",
    helpful: 19,
  },
  {
    id: "rev-6",
    author: "Omar Farooq",
    location: "Toronto, CA",
    platform: "ios",
    rating: 4,
    language: "EN",
    version: "v2.4.0",
    date: "Dec 23, 2026",
    title: "Great privacy policy, would love a lock-screen widget",
    comment:
      "Really appreciate that tasbeeh history and bookmarks stay on the device with no sign-up required. Adding an iOS lock-screen countdown widget would make it a solid 5 stars for me.",
    helpful: 35,
  },
  {
    id: "rev-7",
    author: "Sana Tariq",
    location: "Houston, US",
    platform: "android",
    rating: 5,
    language: "EN",
    version: "v2.4.1",
    date: "Dec 21, 2026",
    title: "Zakat calculator and Hijri calendar are handy",
    comment:
      "Everything is two taps away. I used to keep three separate Islamic apps on my phone, now I only open Hidayah Pro.",
    helpful: 16,
  },
  {
    id: "rev-8",
    author: "Hamza Malik",
    location: "Jeddah, SA",
    platform: "ios",
    rating: 3,
    language: "EN",
    version: "v2.4.0",
    date: "Dec 19, 2026",
    title: "Hijri date was 1 day off before manual offset",
    comment:
      "Had to adjust the Hijri calendar by 1 day to match local sighting in Jeddah. Otherwise the prayer times, Hajj guide and Qibla are genuinely awesome.",
    helpful: 12,
    reply: {
      text: "Thanks for sharing Hamza! We are making the Hijri sighting offset easier to spot in Prayer Settings in the next update.",
      date: "Dec 20, 2026",
    },
  },
];

export const APP_RELEASES: AppRelease[] = [
  {
    version: "v2.4.1",
    status: "Live",
    platforms: "Android · iOS",
    rolloutPct: 100,
    otaBadge: "EAS OTA · Live",
    date: "Dec 22, 2026",
    downloadsOnVersion: 42860,
    crashFree: "99.94%",
    notes: [
      "Improved per-prayer Azan alarm reliability on Android 15 & iOS 18.",
      "Refined Pashto typography inside Wudu and Salah illustrated guides.",
      "Reduced cold start time to 0.42s and cached Hijri dates offline.",
    ],
  },
  {
    version: "v2.4.0",
    status: "Previous",
    platforms: "Android · iOS",
    rolloutPct: 100,
    otaBadge: "Store Binary",
    date: "Nov 28, 2026",
    downloadsOnVersion: 14120,
    crashFree: "99.91%",
    notes: [
      "Added All Categories sheet with Seerat-un-Nabi, Baby Names & Kids Kitab.",
      "Introduced circular Tasbih daily goal ring and Dhikr history reset.",
      "Enhanced Qibla compass distance-to-Makkah calibration prompt.",
    ],
  },
  {
    version: "v2.3.5",
    status: "Previous",
    platforms: "Android · iOS",
    rolloutPct: 100,
    otaBadge: "EAS OTA",
    date: "Oct 19, 2026",
    downloadsOnVersion: 3890,
    crashFree: "99.89%",
    notes: [
      "Added optional Quran recitation practice with on-device speech support.",
      "Expanded Sunnah Duas search across English, Urdu and Arabic topics.",
    ],
  },
  {
    version: "v2.3.0",
    status: "Previous",
    platforms: "Android · iOS",
    rolloutPct: 100,
    otaBadge: "Store Binary",
    date: "Sep 08, 2026",
    downloadsOnVersion: 1580,
    crashFree: "99.86%",
    notes: [
      "Added OpenStreetMap nearby Masjids finder with no tracking SDKs.",
      "Updated Privacy Policy disclosures for Google Play & App Store.",
    ],
  },
];

export const INITIAL_FEEDBACK: FeedbackItem[] = [
  {
    id: "fb-101",
    subject: "iOS Lock-Screen Next Prayer Widget",
    userName: "Omar F.",
    userLocation: "Toronto, CA",
    platform: "ios",
    version: "v2.4.1",
    category: "Feature Request",
    status: "Planned",
    date: "Dec 29, 2026",
    message:
      "Would love a minimal lock-screen widget displaying the countdown to the next Fard prayer in emerald/gold.",
    votes: 142,
  },
  {
    id: "fb-102",
    subject: "More Pashto translations in Sunnah Duas",
    userName: "Zeeshan A.",
    userLocation: "Peshawar, PK",
    platform: "android",
    version: "v2.4.1",
    category: "Localization",
    status: "In Review",
    date: "Dec 28, 2026",
    message:
      "Several morning and evening Azkar show Urdu/English fallback instead of Pashto. Happy to help proofread.",
    votes: 86,
  },
  {
    id: "fb-103",
    subject: "Quick Hijri offset prompt for regional moon sighting",
    userName: "Hamza M.",
    userLocation: "Jeddah, SA",
    platform: "ios",
    version: "v2.4.0",
    category: "Prayer Times",
    status: "Open",
    date: "Dec 26, 2026",
    message:
      "Please surface the ±1 day Hijri sighting offset toggle right inside the Hijri Calendar header.",
    votes: 64,
  },
  {
    id: "fb-104",
    subject: "Offline backup export for Tasbih history",
    userName: "Nadia K.",
    userLocation: "London, GB",
    platform: "android",
    version: "v2.4.1",
    category: "Feature Request",
    status: "Open",
    date: "Dec 24, 2026",
    message:
      "Since Hidayah Pro has no cloud accounts, a local JSON/text export before changing phones would be amazing.",
    votes: 93,
  },
  {
    id: "fb-105",
    subject: "Custom quiet-hours option for Nafl reminders",
    userName: "Yusuf H.",
    userLocation: "Chicago, US",
    platform: "ios",
    version: "v2.4.1",
    category: "Support",
    status: "In Review",
    date: "Dec 21, 2026",
    message:
      "Asking how to keep Fard Azan active on Silent mode while pausing optional Nafl reminders during work hours.",
    votes: 41,
  },
  {
    id: "fb-106",
    subject: "Reciter audio speed control (0.85x / 1.0x)",
    userName: "Mariam S.",
    userLocation: "Karachi, PK",
    platform: "android",
    version: "v2.4.0",
    category: "Feature Request",
    status: "Resolved",
    date: "Dec 14, 2026",
    message:
      "Slowing down Quran recitation slightly helps beginners follow Tajweed during daily memorization.",
    votes: 118,
  },
];

export const QUICK_REPLY_TEMPLATES = [
  "JazakAllah Khair for your kind feedback! We are glad Hidayah Pro helps your daily worship.",
  "Thank you for sharing this suggestion with Stratix Solutions — we have logged it for an upcoming update.",
  "You can adjust calculation method & Hijri offset anytime inside Prayer Settings. Let us know at stratixsolutions2@gmail.com if you need help!",
];

export function formatCompactNumber(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(value >= 100_000 ? 0 : 1)}K`;
  return value.toLocaleString("en-US");
}
