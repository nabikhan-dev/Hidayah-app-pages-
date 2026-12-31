import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Get help with Hidayah Pro, including tasbeeh history, location, prayer notifications, and deleting locally stored app data.",
};

const SUPPORT_FAQS = [
  {
    q: "How do I reset my tasbeeh counter or history?",
    a: "Use the reset control on the tasbeeh counter screen to reset the current count. To remove saved entries, open the tasbeeh history and use its clear or delete action, then confirm. Resetting or deleting cannot be undone.",
  },
  {
    q: "How do I change my location?",
    a: "Open Hidayah's location or prayer settings and choose a location manually. If you prefer automatic location, allow location access while using the App in your device's Privacy & Security or App Permissions settings.",
  },
  {
    q: "How do I turn off prayer-time notifications?",
    a: "Turn prayer reminders off in Hidayah's notification settings. You can also disable all Hidayah notifications in iOS or Android system notification settings.",
  },
  {
    q: "How do I delete all Hidayah data?",
    a: "Uninstall Hidayah from your device. Your tasbeeh counts, history, goals, settings, madhhab or maslak choice, language, chosen reciter, and bookmarks are stored only locally, so uninstalling permanently removes them.",
  },
  {
    q: "Can I use Hidayah without location permission?",
    a: "Yes. Location access is optional. You can choose your location manually for prayer times and Qibla calculations.",
  },
  {
    q: "Why might prayer times or the Hijri date differ locally?",
    a: "Results can vary by calculation method, madhhab or juristic setting, location, time zone, and local moon sighting. Verify important dates and prayer times with your local mosque or a qualified scholar.",
  },
  {
    q: "Does Hidayah record my recitation?",
    a: "Hidayah does not store or upload recordings. Microphone and speech recognition are used only after you start a recitation-practice session.",
  },
  {
    q: "Is Hidayah Pro really free?",
    a: "Yes. Hidayah Pro is completely free with no ads, subscriptions, or in-app purchases.",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#F8F3E8] text-[#0D4A36]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 sm:py-16">
        <header className="emerald-surface rounded-[28px] p-8 text-white sm:p-12">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C56B]">
            Help center
          </span>
          <h1 className="mt-3 text-[34px] font-extrabold tracking-tight sm:text-[44px]">
            Hidayah Pro Support
          </h1>
          <p className="mt-3 max-w-[600px] text-[15px] leading-[1.65] text-white/80">
            Find quick answers for common settings and contact us directly if
            you still need help.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-5">
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-[24px] border border-[#D4E1D6] bg-[#E2EBE3] p-7">
              <h2 className="text-[20px] font-extrabold text-[#0B4F3A]">
                Contact support
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#3B4B44]">
                For technical help, privacy questions, or content concerns,
                email us at:
              </p>
              <a
                href="mailto:stratixsolutions2@gmail.com"
                className="mt-4 inline-block break-all rounded-xl bg-[#0B4F3A] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#083D2C]"
              >
                stratixsolutions2@gmail.com
              </a>
              <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4B5A53]">
                Please include your device model, iOS or Android version,
                Hidayah app version, and a short description of the issue. Do
                not send passwords, sensitive information, location history, or
                voice recordings.
              </p>
              <p className="mt-5 border-t border-[#C4D3C6] pt-4 text-[13.5px] text-[#0B4F3A]">
                <strong>Publisher:</strong> Stratix Solutions
              </p>
            </div>
          </aside>

          <section className="lg:col-span-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C6760]">
              Common questions
            </span>
            <h2 className="mt-1 text-[26px] font-extrabold tracking-tight text-[#0B4F3A]">
              Frequently asked questions
            </h2>

            <div className="mt-6 space-y-3">
              {SUPPORT_FAQS.map((item) => (
                <article
                  key={item.q}
                  className="rounded-2xl border border-[#EAE5D8] bg-white p-6 shadow-[0_2px_10px_rgba(11,79,58,0.03)]"
                >
                  <h3 className="text-[15.5px] font-bold text-[#0B4F3A]">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5C6760]">
                    {item.a}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E5E0D3] pt-6 text-[13.5px]">
              <Link
                href="/"
                className="font-semibold text-[#0B4F3A] underline underline-offset-4"
              >
                ← Back to Hidayah Pro home
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
