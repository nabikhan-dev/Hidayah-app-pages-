import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for using the Hidayah Pro Islamic companion app on iOS and Android.",
};

const TOC = [
  { id: "acceptance", label: "1. Acceptance" },
  { id: "eligibility", label: "2. Eligibility" },
  { id: "license", label: "3. License" },
  { id: "acceptable-use", label: "4. Acceptable use" },
  { id: "religious-disclaimer", label: "5. Religious disclaimer" },
  { id: "accuracy", label: "6. Accuracy" },
  { id: "third-parties", label: "7. Third parties" },
  { id: "intellectual-property", label: "8. Intellectual property" },
  { id: "privacy", label: "9. Privacy" },
  { id: "availability", label: "10. Availability and updates" },
  { id: "warranty", label: "11. No warranty" },
  { id: "liability", label: "12. Liability" },
  { id: "law", label: "13. Governing law" },
  { id: "changes", label: "14. Changes" },
  { id: "contact", label: "15. Contact" },
];

export default function TermsPage() {
  return (
    <div id="top" className="min-h-screen bg-[#F8F3E8] text-[#0D4A36]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 sm:py-16">
        <header className="emerald-surface rounded-[28px] p-8 text-white sm:p-12">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C56B]">
            Legal
          </span>
          <h1 className="mt-3 text-[34px] font-extrabold tracking-tight sm:text-[44px]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 max-w-[660px] text-[15px] leading-[1.65] text-white/80">
            These terms govern your use of the Hidayah Pro mobile application
            on iOS and Android.
          </p>
          <p className="mt-5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-medium text-[#F4DF97]">
            Effective date: 10 Oct, 2026
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-5">
          <aside className="lg:col-span-3">
            <div className="sticky top-28 rounded-2xl border border-[#E5E0D3] bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B4F3A]">
                On this page
              </p>
              <nav aria-label="Terms table of contents" className="mt-3">
                <ol className="space-y-1.5 text-[13px] text-[#5C6760]">
                  {TOC.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-lg px-2 py-1 transition-colors hover:bg-[#F8F3E8] hover:text-[#0B4F3A]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          <article className="space-y-10 text-[15px] leading-[1.7] text-[#3E4C46] lg:col-span-9">
            <section className="rounded-2xl border border-[#E6CD77] bg-[#F4DF97]/65 p-6 sm:p-8">
              <h2 className="text-[20px] font-extrabold text-[#0B4F3A]">
                Before you use Hidayah Pro
              </h2>
              <p className="mt-2.5 text-[#2D3C36]">
                Hidayah Pro is a free Islamic companion for personal use. Its
                religious, location, compass, calendar, and calculation features
                are helpful references — not religious rulings or guaranteed
                measurements. Always verify important information with your
                local mosque or a qualified scholar.
              </p>
            </section>

            <section id="acceptance" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                1. Acceptance of these terms
              </h2>
              <p>
                These Terms &amp; Conditions (“Terms”) are a legal agreement
                between you and Stratix Solutions (“Publisher,” “Hidayah,” “we,”
                “us,” or “our”) for your use of the Hidayah mobile application,
                package identifier <strong>com.nabi12.NoorTasbeeh</strong>. By
                downloading or using the App, you agree to these Terms and the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#0B4F3A] underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            <section id="eligibility" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                2. Eligibility
              </h2>
              <p>
                You may use the App if you can legally enter into these Terms in
                your jurisdiction. If you are under the age of legal majority,
                use the App only with the permission and supervision of a parent
                or legal guardian.
              </p>
            </section>

            <section id="license" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                3. License grant
              </h2>
              <p>
                Subject to these Terms, the Publisher grants you a limited,
                free, personal, non-commercial, non-exclusive, non-transferable,
                and revocable license to install and use the App on devices you
                own or control.
              </p>
            </section>

            <section id="acceptable-use" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                4. Acceptable use
              </h2>
              <p>
                You agree to use Hidayah respectfully, lawfully, and only for
                its intended personal purposes, without reverse engineering,
                scraping third-party APIs, redistributing protected content, or
                misrepresenting affiliation with the Publisher.
              </p>
            </section>

            <section id="religious-disclaimer" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                5. Religious content disclaimer
              </h2>
              <p>
                Prayer times, Qibla direction, Hijri dates, Quran translations,
                duas, the 99 Names of Allah, and the Learn Salah and Learn Wudu
                guides are provided for convenience and educational reference.
                They are not a fatwa service or substitute for qualified
                religious guidance.
              </p>
            </section>

            <section id="accuracy" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                6. Location, compass, and calculation accuracy
              </h2>
              <p>
                Prayer-time and Qibla calculations depend on device sensors,
                coordinates, magnetic conditions, calculation method, and
                juristic settings. Verify important times and directions with
                your local mosque.
              </p>
            </section>

            <section id="third-parties" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                7. Third-party content, APIs, and links
              </h2>
              <p>
                Hidayah integrates third-party services for prayer times, Hijri
                dates, Quran text, audio, maps, speech recognition, and updates.
                Those services are governed by their own terms and availability.
              </p>
            </section>

            <section id="intellectual-property" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                8. Intellectual property
              </h2>
              <p>
                The App&apos;s original software, design, branding, and logo
                belong to Stratix Solutions or its licensors. Third-party Quran
                text, translations, recitations, and map data remain the
                property of their respective rights holders.
              </p>
            </section>

            <section id="privacy" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                9. Privacy and permissions
              </h2>
              <p>
                Hidayah has no accounts, ads, subscriptions, or tracking SDKs.
                Optional permissions and external requests are detailed in the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#0B4F3A] underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            <section id="availability" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                10. App availability and updates
              </h2>
              <p>
                We may release fixes, improvements, or over-the-air updates via
                app stores or Expo / EAS Updates (<code>u.expo.dev</code>), and
                may modify or discontinue features as needed.
              </p>
            </section>

            <section id="warranty" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                11. No warranty
              </h2>
              <p>
                To the fullest extent permitted by law, Hidayah is provided{" "}
                <strong>“as is” and “as available”</strong> without warranties
                of any kind, express or implied.
              </p>
            </section>

            <section id="liability" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                12. Limitation of liability
              </h2>
              <p>
                To the fullest extent permitted by law, Stratix Solutions will
                not be liable for indirect, incidental, special, or
                consequential damages arising from use of the free App or
                reliance on calculations, maps, or third-party content.
              </p>
            </section>

            <section id="law" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                13. Governing law
              </h2>
              <p>
                These Terms are governed by the laws of Pakistan, except where
                mandatory consumer law in your jurisdiction requires otherwise.
              </p>
            </section>

            <section id="changes" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                14. Changes to these terms
              </h2>
              <p>
                We may update these Terms periodically. Revised Terms will be
                posted on this page with an updated effective date.
              </p>
            </section>

            <section
              id="contact"
              className="rounded-2xl border border-[#E5E0D3] bg-white p-6 sm:p-8"
            >
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                15. Contact information
              </h2>
              <p className="mt-3">
                <strong>Publisher:</strong> Stratix Solutions
                <br />
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:stratixsolutions2@gmail.com"
                  className="font-semibold text-[#0B4F3A] underline underline-offset-4"
                >
                  stratixsolutions2@gmail.com
                </a>
                <br />
                <strong>Jurisdiction:</strong> Pakistan
              </p>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E0D3] pt-6 text-[13.5px]">
              <Link
                href="/"
                className="font-semibold text-[#0B4F3A] underline underline-offset-4"
              >
                ← Back to Hidayah Pro home
              </Link>
              <a
                href="#top"
                className="font-medium text-[#5C6760] hover:text-[#0B4F3A]"
              >
                ↑ Back to top
              </a>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
