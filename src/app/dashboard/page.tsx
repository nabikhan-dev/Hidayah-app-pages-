import type { Metadata } from "next";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Hidayah Pro app analytics dashboard preview tracking downloads, Google Play and App Store ratings, reviews, engagement, languages, and releases.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardPage() {
  return <DashboardClient />;
}
