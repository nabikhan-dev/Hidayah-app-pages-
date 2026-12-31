import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read Hidayah Pro's privacy policy, including how local app data, location, microphone, speech recognition, notifications, and third-party services are handled.",
};

const TOC = [
  { id: "short-version", label: "The short version" },
  { id: "scope", label: "1. Scope and publisher" },
  { id: "not-collected", label: "2. What we do not collect" },
  { id: "device-data", label: "3. Data on your device" },
  { id: "permissions", label: "4. Permissions" },
  { id: "third-parties", label: "5. Third-party services" },
  { id: "retention", label: "6. Retention and deletion" },
  { id: "children", label: "7. Children's privacy" },
  { id: "rights", label: "8. Your legal rights" },
  { id: "security", label: "9. Security" },
  { id: "international", label: "10. International users" },
  { id: "store-disclosures", label: "11. Store disclosures" },
  { id: "changes", label: "12. Changes" },
  { id: "contact", label: "13. Contact" },
];

export default function PrivacyPage() {
  return (
    <div id="top" className="min-h-screen bg-[#F8F3E8] text-[#0D4A36]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 sm:py-16">
        <header className="emerald-surface rounded-[28px] p-8 text-white sm:p-12">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C56B]">
            Legal
          </span>
          <h1 className="mt-3 text-[34px] font-extrabold tracking-tight sm:text-[44px]">
            Privacy Policy
          </h1>
          <p className="mt-3 max-w-[660px] text-[15px] leading-[1.65] text-white/80">
            This policy explains what Hidayah Pro processes, what stays on your
            device, when third-party services receive a request, and the choices
            available to you.
          </p>
          <p className="mt-5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-medium text-[#F4DF97]">
            Last updated: 10 Oct, 2026
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-5">
          <aside className="lg:col-span-3">
            <div className="sticky top-28 rounded-2xl border border-[#E5E0D3] bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B4F3A]">
                On this page
              </p>
              <nav aria-label="Privacy Policy table of contents" className="mt-3">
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
            <section
              id="short-version"
              className="rounded-2xl border border-[#D4E1D6] bg-[#E2EBE3] p-6 sm:p-8"
            >
              <h2 className="text-[20px] font-extrabold text-[#0B4F3A]">
                The short version
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[#2D3C36]">
                <li>
                  <strong>No accounts:</strong> Hidayah Pro has no sign-up or
                  login and does not ask for your name, email address, or phone
                  number.
                </li>
                <li>
                  <strong>No ads or tracking:</strong> there are no advertising,
                  analytics, crash-reporting, or third-party tracking SDKs.
                </li>
                <li>
                  <strong>Your app data stays on your device:</strong> tasbeeh
                  activity, goals, settings, preferences, and bookmarks are
                  stored locally and are not received by us.
                </li>
                <li>
                  <strong>Optional features use limited data:</strong> location
                  and voice features operate only when you choose to use them.
                  Some requests are handled by the external services listed
                  below.
                </li>
              </ul>
            </section>

            <section id="scope" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                1. Introduction, scope, and publisher
              </h2>
              <p>
                This Privacy Policy applies to the Hidayah mobile application
                for iOS and Android, package or bundle identifier{" "}
                <strong>com.nabi12.NoorTasbeeh</strong> (the “App”), and this
                informational website.
              </p>
              <p>
                The App is published by Stratix Solutions (“Hidayah,” “we,”
                “us,” or “our”). This policy describes the App&apos;s current
                data practices as of the date shown above.
              </p>
              <p>
                This website contains no account system, contact form,
                advertising, analytics, cookies, or tracking scripts. Once
                deployed, the hosting provider may process ordinary web-server
                information such as IP addresses and request logs under its own
                terms.
              </p>
            </section>

            <section id="not-collected" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                2. Information we do not collect
              </h2>
              <p>
                We do not collect, receive, or maintain a user profile or
                database of Hidayah users. In particular, we do not collect:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  names, email addresses, phone numbers, postal addresses, or
                  account credentials;
                </li>
                <li>
                  payment or purchase information — the App has no
                  subscriptions, in-app purchases, or paid plans;
                </li>
                <li>
                  advertising identifiers or data used for targeted advertising;
                </li>
                <li>
                  analytics, engagement profiles, or cross-app and cross-site
                  tracking data;
                </li>
                <li>
                  crash reports or diagnostics through a crash-reporting SDK;
                </li>
                <li>
                  your stored tasbeeh history, goals, settings, madhhab or
                  maslak choice, language, chosen reciter, or bookmarks; or
                </li>
                <li>microphone recordings.</li>
              </ul>
              <p>
                We do not sell, rent, trade, or monetize personal information.
                We do not operate servers that receive your locally stored
                Hidayah data.
              </p>
            </section>

            <section id="device-data" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                3. Information processed on your device
              </h2>
              <p>
                Hidayah stores the following information only in local storage
                on your device so the App can remember your choices:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>tasbeeh counts, saved history, and goals;</li>
                <li>
                  app settings, language, and madhhab or maslak selection;
                </li>
                <li>your chosen Quran reciter; and</li>
                <li>Quran bookmarks.</li>
              </ul>
              <p>
                This local data does not leave your device and is never received
                by us. It remains available only on that device until you delete
                it through the App, clear the App&apos;s storage, or uninstall
                the App.
              </p>
            </section>

            <section id="permissions" className="space-y-4">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                4. Device permissions and network access
              </h2>
              <p>
                Hidayah requests a permission only when it supports a relevant
                feature. Location, microphone and speech recognition, and
                notifications are optional.
              </p>

              <div className="space-y-4">
                <div className="rounded-2xl border border-[#E5E0D3] bg-white p-6">
                  <h3 className="text-[16px] font-bold text-[#0B4F3A]">
                    Location — while using the App
                  </h3>
                  <p className="mt-2">
                    <strong>Why:</strong> Hidayah uses precise or approximate
                    location while the App is open to calculate prayer times,
                    determine Qibla direction, and find nearby mosques. Android
                    permissions are <code>ACCESS_FINE_LOCATION</code> and{" "}
                    <code>ACCESS_COARSE_LOCATION</code>. On iOS, access is
                    limited to “When In Use.” Background location is explicitly
                    blocked.
                  </p>
                  <p className="mt-2">
                    <strong>Your choice:</strong> location permission is
                    optional. You can choose a location manually instead.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5E0D3] bg-white p-6">
                  <h3 className="text-[16px] font-bold text-[#0B4F3A]">
                    Microphone and speech recognition
                  </h3>
                  <p className="mt-2">
                    <strong>Why:</strong> used only in the Quran
                    recitation-practice feature and only after you actively
                    start a practice session. Recognition may happen on-device
                    or via Apple or Google platform speech-recognition services.
                    We do not store or upload recordings.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5E0D3] bg-white p-6">
                  <h3 className="text-[16px] font-bold text-[#0B4F3A]">
                    Notifications
                  </h3>
                  <p className="mt-2">
                    <strong>Why:</strong> local device notifications for prayer
                    times and reminders only. Scheduled directly on your device;
                    we do not operate a push-notification server.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5E0D3] bg-white p-6">
                  <h3 className="text-[16px] font-bold text-[#0B4F3A]">
                    Internet access
                  </h3>
                  <p className="mt-2">
                    <strong>Why:</strong> used to fetch Quran text,
                    translations, recitation audio, prayer times, Hijri dates,
                    map tiles and nearby-mosque data, and App updates.
                  </p>
                </div>
              </div>
            </section>

            <section id="third-parties" className="space-y-4">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                5. Third-party services
              </h2>
              <p>
                Hidayah contacts third-party services only to provide the
                features listed below. Their handling of information is
                controlled by their own policies.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-[#E5E0D3] bg-white">
                <table className="w-full min-w-[620px] border-collapse text-left text-[13.5px]">
                  <thead className="border-b border-[#E5E0D3] bg-[#EFECE3] text-[#0B4F3A]">
                    <tr>
                      <th className="p-4 font-bold">Service</th>
                      <th className="p-4 font-bold">Purpose</th>
                      <th className="p-4 font-bold">Policy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE2]">
                    <tr>
                      <td className="p-4 font-semibold text-[#0B4F3A]">
                        AlAdhan API
                      </td>
                      <td className="p-4">Prayer times and Hijri calendar</td>
                      <td className="p-4">
                        <a
                          href="https://aladhan.com/credits-and-terms"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#0B4F3A]"
                        >
                          AlAdhan Terms
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[#0B4F3A]">
                        Ummah API
                      </td>
                      <td className="p-4">Optional Hijri date source</td>
                      <td className="p-4">
                        <a
                          href="https://ummahapi.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#0B4F3A]"
                        >
                          Ummah API
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[#0B4F3A]">
                        Quran.com API &amp; CDN
                      </td>
                      <td className="p-4">
                        Quran text, translations, and recitation audio
                      </td>
                      <td className="p-4">
                        <a
                          href="https://quran.com/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#0B4F3A]"
                        >
                          Quran.com Privacy
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[#0B4F3A]">
                        AlQuran Cloud
                      </td>
                      <td className="p-4">Quran data</td>
                      <td className="p-4">
                        <a
                          href="https://alquran.cloud/terms-and-conditions"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#0B4F3A]"
                        >
                          AlQuran Cloud Terms
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[#0B4F3A]">
                        OpenStreetMap &amp; Overpass API
                      </td>
                      <td className="p-4">
                        Map tiles and nearby-mosque search
                      </td>
                      <td className="p-4">
                        <a
                          href="https://osmfoundation.org/wiki/Privacy_Policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#0B4F3A]"
                        >
                          OSM Privacy
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[#0B4F3A]">
                        Google Maps / Apple Maps
                      </td>
                      <td className="p-4">Map display on Android / iOS</td>
                      <td className="p-4">
                        <a
                          href="https://policies.google.com/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#0B4F3A]"
                        >
                          Google
                        </a>{" "}
                        ·{" "}
                        <a
                          href="https://www.apple.com/legal/privacy/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#0B4F3A]"
                        >
                          Apple
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[#0B4F3A]">
                        Expo / EAS Updates
                      </td>
                      <td className="p-4">
                        Over-the-air delivery of app updates
                      </td>
                      <td className="p-4">
                        <a
                          href="https://expo.dev/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#0B4F3A]"
                        >
                          Expo Privacy
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="retention" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                6. Data retention and deletion
              </h2>
              <p>
                We have no server-side user database and therefore retain no
                Hidayah account or activity data. Local data remains on your
                device until you delete it in the App, clear app storage, or
                uninstall Hidayah.
              </p>
            </section>

            <section id="children" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                7. Children&apos;s privacy
              </h2>
              <p>
                Hidayah is suitable for a general audience and can be used by
                people of all ages. We do not knowingly collect personal
                information from anyone, including children under 13 or the
                equivalent minimum age in their country.
              </p>
            </section>

            <section id="rights" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                8. Your legal rights
              </h2>
              <p>
                Under GDPR / UK GDPR, CCPA / CPRA, and similar privacy laws, we
                do not sell or share personal information and do not maintain
                user accounts. You exercise control by changing device
                permissions or deleting locally stored app data.
              </p>
            </section>

            <section id="security" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                9. Security
              </h2>
              <p>
                Hidayah minimizes risk by not creating accounts, not operating
                user-data servers, and storing personal app activity locally.
                Device-level protections remain under your control.
              </p>
            </section>

            <section id="international" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                10. International users
              </h2>
              <p>
                When you request online content, mapping, location-based
                results, updates, or platform speech recognition, the relevant
                provider may process the request in a country different from
                yours under its own privacy policy.
              </p>
            </section>

            <section id="store-disclosures" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                11. Apple App Store and Google Play disclosures
              </h2>
              <p>
                This policy aligns with Hidayah&apos;s App Store privacy-label
                and Google Play Data Safety disclosures: no accounts, ads,
                analytics, tracking, data sale, or server-side storage by the
                publisher.
              </p>
            </section>

            <section id="changes" className="space-y-3">
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                12. Changes to this policy
              </h2>
              <p>
                We may update this Privacy Policy when Hidayah&apos;s features,
                service providers, or legal obligations change. The revised
                version will be posted on this page with an updated date.
              </p>
            </section>

            <section
              id="contact"
              className="rounded-2xl border border-[#E5E0D3] bg-white p-6 sm:p-8"
            >
              <h2 className="text-[22px] font-extrabold text-[#0B4F3A]">
                13. How to contact us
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
