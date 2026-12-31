"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlarmClock,
  ChevronDown,
  CloudSun,
  Compass,
  Languages,
  MapPin,
  Moon,
  Settings,
  Smartphone,
  Sun,
  SunMedium,
  Sunrise,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Footer } from "./Footer";
import {
  CountUpNumber,
  FadeInUp,
  ParallaxPhone,
  RevealText,
  SmoothCard,
  STANDARD_EASE,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import { StoreButtons } from "./StoreButtons";
import { withBasePath } from "@/lib/basePath";

const PRAYERS = [
  { name: "Fajr", time: "4:18 AM", icon: Sunrise },
  { name: "Dhuhr", time: "12:02 PM", icon: Sun },
  { name: "Asr", time: "4:35 PM", icon: SunMedium },
  { name: "Maghrib", time: "6:22 PM", icon: CloudSun },
  { name: "Isha", time: "7:45 PM", icon: Moon },
];

const STATS = [
  {
    value: 5,
    decimals: 0,
    line1: "DAILY PRAYERS",
    line2: "WITH AZAN ALARMS",
  },
  {
    value: 99,
    decimals: 0,
    line1: "NAMES OF ALLAH",
    line2: "WITH MEANINGS",
  },
  {
    value: 4,
    decimals: 0,
    line1: "LANGUAGES",
    line2: "EN · UR · AR · PS",
  },
  {
    value: 5.0,
    decimals: 1,
    line1: "GOOGLE PLAY",
    line2: "RATING",
  },
];

const CORE_FEATURES = [
  {
    title: "PRAYER TIMES & AZAN",
    description:
      "Live countdown to the next prayer and a separate alarm for every Fard and Nafl prayer, with your choice of Azan.",
    icon: AlarmClock,
    bgClass: "bg-[#DFE9E0]",
  },
  {
    title: "QIBLA COMPASS",
    description:
      "Finds the direction of the Kaaba from your city and shows the distance to Makkah. Just hold your phone flat.",
    icon: Compass,
    bgClass: "bg-white",
  },
  {
    title: "TASBIH & AZKAR",
    description:
      "A digital Tasbih with daily goals, recommended Azkar and a history of your Dhikr.",
    icon: Settings,
    bgClass: "bg-[#F3DC8E]",
  },
];

const GUIDE_STEPS = [
  {
    number: 1,
    title: "Wudu & Ghusl",
    detail: "illustrated, one step at a time",
    focus: "wudu" as const,
  },
  {
    number: 2,
    title: "Salah, Tasbih & Janaza",
    detail: "complete methods",
    focus: "salah" as const,
  },
  {
    number: 3,
    title: "Sunnah Duas",
    detail: "searchable, by daily-life topic",
    focus: "both" as const,
  },
];

const DEEN_TILES = [
  { title: "Quran", subtitle: "Read & recite", bg: "bg-[#DFE9E0]" },
  {
    title: "Tafseer",
    subtitle: "Understand the meaning",
    bg: "bg-[#F2E5BA]",
  },
  { title: "Hajj & Umrah", subtitle: "Complete guidance", bg: "bg-[#DFE9E0]" },
  { title: "Zakat", subtitle: "Calculator", bg: "bg-[#DFE9E0]" },
  { title: "Masjids", subtitle: "Nearby mosques", bg: "bg-[#F3DC8E]" },
  { title: "Hijri Calendar", subtitle: "Islamic dates", bg: "bg-[#DFE9E0]" },
  {
    title: "Seerat-un-Nabi",
    subtitle: "Life of the Prophet",
    bg: "bg-[#DFE9E0]",
  },
  { title: "Baby Name", subtitle: "With meanings", bg: "bg-[#F3DC8E]" },
  { title: "Kids & Kitab", subtitle: "Learn & read", bg: "bg-[#DFE9E0]" },
];

const WHY_CARDS = [
  {
    title: "CALM & SIMPLE INTERFACE",
    description:
      "Everything you need is two taps away. No clutter between you and your Ibadah.",
    icon: Smartphone,
    bgClass: "bg-[#DFE9E0]",
  },
  {
    title: "IN YOUR LANGUAGE",
    description:
      "Arabic text with English and Urdu side by side, plus Pashto support across the app.",
    icon: Languages,
    bgClass: "bg-white",
  },
  {
    title: "ACCURATE FOR YOUR CITY",
    description:
      "Prayer times and Qibla are calculated from your location, wherever you are.",
    icon: MapPin,
    bgClass: "bg-[#F3DC8E]",
  },
];

const FAQS = [
  {
    q: "Is Hidayah Pro free?",
    a: "Yes. Hidayah Pro is completely free to download and use — with no ads, no subscriptions, no tracking, and no in-app purchases.",
  },
  {
    q: "Which languages does it support?",
    a: "Hidayah Pro supports English, Urdu, Arabic, and Pashto across the app, including side-by-side Arabic, English, and Urdu in our step-by-step guides and Duas.",
  },
  {
    q: "How accurate is the Qibla direction?",
    a: "Qibla direction and distance to Makkah are calculated accurately from your city or device location using your phone's compass sensor — simply hold your phone flat for the best reading.",
  },
  {
    q: "Can I choose the Azan sound for each prayer?",
    a: "Yes. You can configure a separate alarm and choose your preferred Azan sound for every Fard and Nafl prayer, or toggle notifications individually at any time.",
  },
];

export function HomeClient() {
  const [activePrayer, setActivePrayer] = useState("Asr");
  const [activeGuide, setActiveGuide] = useState<"wudu" | "salah" | "both">(
    "wudu"
  );
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="min-h-screen bg-[#F8F3E8] text-[#0B4B37]">
      <Navbar />

      <main id="main-content">
        {/* 1. HERO SECTION */}
        <section className="relative pt-10 pb-10 sm:pt-12 sm:pb-14 lg:pt-16">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="relative">
              {/* Headline sits above left side of the green card */}
              <div className="lg:max-w-[64%]">
                <h1 className="text-[#114835] tracking-[-0.02em]">
                  <RevealText
                    immediate
                    delay={0.05}
                    className="text-[40px] font-bold uppercase leading-[1.08] sm:text-[54px] lg:text-[62px] xl:text-[66px]"
                  >
                    YOUR DAILY
                  </RevealText>
                  <RevealText
                    immediate
                    delay={0.14}
                    className="text-[40px] font-normal italic uppercase leading-[1.08] text-[#114835] sm:text-[54px] lg:text-[62px] xl:text-[66px]"
                  >
                    PATH TO HIDAYAH PRO
                  </RevealText>
                </h1>
              </div>

              {/* Full-width dark emerald hero card extending behind the right phone */}
              <motion.div
                initial={{ opacity: 0, y: 26, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.72,
                  delay: 0.18,
                  ease: STANDARD_EASE,
                }}
                className="emerald-surface mt-7 w-full rounded-[28px] p-7 text-white sm:p-10 lg:px-11 lg:py-11"
              >
                <div className="lg:max-w-[56%] xl:max-w-[54%]">
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.3,
                      ease: STANDARD_EASE,
                    }}
                    className="text-[13px] font-medium text-[#C9AE59] sm:text-[14px]"
                  >
                    Never miss a prayer azan alarms for all five
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.38,
                      ease: STANDARD_EASE,
                    }}
                    className="mt-3 max-w-[540px] text-[20px] font-medium leading-[1.35] text-white sm:text-[24px] lg:text-[27px]"
                  >
                    Prayer times, Qibla, Quran, Duas and step-by-step guides for
                    Wudu and Salah, in English and Urdu, in one calm app.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.46,
                      ease: STANDARD_EASE,
                    }}
                  >
                    <StoreButtons className="mt-6" />
                  </motion.div>

                  {/* Interactive 5-Prayer Mini-Strip */}
                  <motion.div
                    role="group"
                    aria-label="Daily prayer schedule preview"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.54,
                      ease: STANDARD_EASE,
                    }}
                    className="mt-10 grid max-w-[560px] grid-cols-5 gap-2 rounded-[20px] bg-white/[0.12] px-3 py-3 sm:px-4 sm:py-3.5"
                  >
                    {PRAYERS.map((prayer, index) => {
                      const Icon = prayer.icon;
                      const isActive = activePrayer === prayer.name;
                      return (
                        <motion.button
                          key={prayer.name}
                          type="button"
                          onClick={() => setActivePrayer(prayer.name)}
                          aria-pressed={isActive}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.45,
                            delay: 0.58 + index * 0.05,
                            ease: STANDARD_EASE,
                          }}
                          whileTap={{ scale: 0.96 }}
                          className={`relative flex flex-col items-center justify-center rounded-[16px] px-1.5 py-3.5 text-center transition-colors duration-200 cursor-pointer sm:px-2 sm:py-4 ${
                            isActive
                              ? "text-[#E9CB6D]"
                              : "text-white/85 hover:text-white"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="active-prayer-card"
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 30,
                              }}
                              className="absolute inset-0 rounded-[16px] border border-[#D7B95D] bg-[#B49B4E]/35"
                            />
                          )}
                          <span className="relative z-10 text-[12px] font-medium sm:text-[13px]">
                            {prayer.name}
                          </span>
                          <Icon
                            className="relative z-10 my-3.5 h-5 w-5 sm:my-4 sm:h-6 sm:w-6"
                            strokeWidth={1.6}
                          />
                          <span className="relative z-10 text-[12px] font-medium tabular-nums sm:text-[13px]">
                            {prayer.time}
                          </span>
                        </motion.button>
                      );
                    })}
                  </motion.div>
                </div>
              </motion.div>

              {/* Right Hero Phone flush to bottom of emerald card, protruding above */}
              <ParallaxPhone
                immediate
                delay={0.2}
                initialX={18}
                offsetY={[8, -10]}
                float
                floatDuration={5.6}
                floatDistance={5}
                className="relative z-10 mx-auto mt-8 w-[270px] sm:w-[320px] lg:absolute lg:right-8 xl:right-10 lg:bottom-0 lg:mt-0 lg:w-[330px] xl:w-[355px]"
              >
                <Image
                  src={withBasePath("/images/phone-hero-home.png")}
                  alt="Hidayah Pro home screen showing Maghrib at 5:01 PM, next prayer countdown, five daily prayers, quick actions and Daily Hadith"
                  width={438}
                  height={840}
                  priority
                  className="phone-shadow h-auto w-full select-none"
                />
              </ParallaxPhone>
            </div>
          </div>
        </section>

        {/* 2. STATS STRIP */}
        <section aria-label="App highlights" className="pt-2 pb-4 sm:pt-4">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <StaggerContainer
              staggerChildren={0.09}
              className="grid grid-cols-2 gap-y-8 gap-x-5 py-8 sm:py-10 lg:grid-cols-4 lg:gap-5"
            >
              {STATS.map((stat) => (
                <StaggerItem key={stat.line1} className="text-left">
                  <div className="text-[38px] font-extrabold leading-none tracking-tight text-[#0B4B37] tabular-nums sm:text-[44px]">
                    <CountUpNumber
                      value={stat.value}
                      decimals={stat.decimals}
                    />
                  </div>
                  <p className="mt-2 text-[10.5px] font-medium italic uppercase leading-[1.4] tracking-[0.05em] text-[#5F6A64]">
                    <span className="block">{stat.line1}</span>
                    <span className="block">{stat.line2}</span>
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* 3. CORE FEATURES SECTION */}
        <section id="features" className="py-12 sm:py-16">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-end gap-y-8 lg:grid-cols-12 lg:gap-5">
              <FadeInUp className="lg:col-span-7 lg:pb-6">
                <h2 className="uppercase tracking-tight text-[#0B4B37]">
                  <RevealText
                    delay={0.04}
                    className="text-[28px] font-extrabold leading-[1.06] sm:text-[34px]"
                  >
                    EVERYTHING A
                  </RevealText>
                  <RevealText
                    delay={0.1}
                    className="text-[28px] font-extrabold leading-[1.06] sm:text-[34px]"
                  >
                    MUSLIM NEEDS
                  </RevealText>
                  <span className="mt-0.5 block text-[26px] font-normal leading-[1.08] text-[#4A5650] sm:text-[32px]">
                    GATHERED INTO ONE
                  </span>
                  <span className="block text-[26px] font-normal leading-[1.08] text-[#4A5650] sm:text-[32px]">
                    SIMPLE APP
                  </span>
                </h2>
                <p className="mt-4 max-w-[480px] text-[13.5px] leading-[1.6] text-[#5F6A64]">
                  No more switching between a prayer-time app, a compass, a
                  counter and a Dua book. Hidayah Pro keeps your whole day of
                  worship in one place.
                </p>
              </FadeInUp>

              <div className="flex justify-center lg:col-span-4 lg:col-start-9">
                <ParallaxPhone
                  offsetY={[24, -14]}
                  float
                  floatDuration={6.4}
                  floatDistance={6}
                  className="relative z-0 w-[220px] sm:w-[245px] lg:-mb-28 lg:w-[265px] xl:w-[295px]"
                >
                  <Image
                    src={withBasePath("/images/phone-tasbih.png")}
                    alt="Hidayah Pro Tasbih Counter showing SubhanAllah recitation, recommended Azkar, circular progress ring and daily goal 33"
                    width={373}
                    height={717}
                    style={{ aspectRatio: "373 / 717" }}
                    className="phone-shadow h-auto w-full select-none"
                  />
                </ParallaxPhone>
              </div>
            </div>

            <StaggerContainer className="relative z-10 mt-6 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-0">
              {CORE_FEATURES.map((card) => {
                const Icon = card.icon;
                return (
                  <StaggerItem key={card.title}>
                    <SmoothCard className="h-full">
                      <article
                        className={`group flex h-full flex-col rounded-[18px] p-6 transition-shadow duration-300 hover:shadow-[0_14px_28px_rgba(11,75,55,0.08)] sm:p-8 lg:p-9 ${card.bgClass}`}
                      >
                        <Icon
                          className="h-6 w-6 text-[#0B4B37] transition-transform duration-300 group-hover:scale-105"
                          strokeWidth={1.65}
                        />
                        <h3 className="mt-12 text-[13px] font-extrabold uppercase tracking-[0.03em] text-[#0B4B37]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.6] text-[#45544E]">
                          {card.description}
                        </p>
                      </article>
                    </SmoothCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* 4. STEP-BY-STEP GUIDES SECTION */}
        <section id="guides" className="py-6 sm:py-10">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <FadeInUp>
              <div className="emerald-surface overflow-hidden rounded-[24px] p-8 text-white sm:p-12 lg:p-14 xl:p-16">
                <div className="grid grid-cols-1 items-center gap-y-10 lg:grid-cols-12 lg:gap-5">
                  {/* Tightly Overlapped Wudu & Salah Phones */}
                  <div className="relative mx-auto flex w-full max-w-[460px] items-start justify-center lg:col-span-6 lg:max-w-none">
                    <ParallaxPhone
                      offsetY={[-14, 14]}
                      initialX={-16}
                      float
                      floatDuration={6.2}
                      floatDistance={6}
                      floatDelay={0}
                      className="relative z-10 w-[50%] max-w-[245px] xl:max-w-[275px]"
                    >
                      <motion.div
                        animate={{
                          opacity: activeGuide === "salah" ? 0.85 : 1,
                          scale: activeGuide === "salah" ? 0.98 : 1,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 26,
                        }}
                      >
                        <Image
                          src={withBasePath("/images/phone-wudu.png")}
                          alt="Hidayah Pro step-by-step Wudu and Ghusl illustrated guide"
                          width={357}
                          height={685}
                          style={{ aspectRatio: "357 / 685" }}
                          className="phone-shadow-dark h-auto w-full select-none"
                        />
                      </motion.div>
                    </ParallaxPhone>

                    <ParallaxPhone
                      offsetY={[16, -16]}
                      delay={0.16}
                      initialX={16}
                      float
                      floatDuration={6.2}
                      floatDistance={6}
                      floatDelay={1.4}
                      className="relative z-20 -ml-14 mt-8 w-[50%] max-w-[245px] xl:max-w-[275px] sm:-ml-16 sm:mt-10"
                    >
                      <motion.div
                        animate={{
                          opacity: activeGuide === "wudu" ? 0.92 : 1,
                          scale: activeGuide === "wudu" ? 1 : 1.02,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 26,
                        }}
                      >
                        <Image
                          src={withBasePath("/images/phone-salah.png")}
                          alt="Hidayah Pro step-by-step Salah, Salat al-Tasbih and Salat al-Janaza guide"
                          width={357}
                          height={685}
                          style={{ aspectRatio: "357 / 685" }}
                          className="phone-shadow-dark h-auto w-full select-none"
                        />
                      </motion.div>
                    </ParallaxPhone>
                  </div>

                  {/* Right Copy & 3 Numbered Interactive Rows */}
                  <FadeInUp delay={0.1} className="lg:col-span-6 lg:pl-4">
                    <h2 className="uppercase tracking-tight text-white">
                      <RevealText
                        delay={0.06}
                        className="text-[28px] font-extrabold leading-[1.06] sm:text-[34px]"
                      >
                        LEARN IT RIGHT,
                      </RevealText>
                      <span className="mt-0.5 block text-[26px] font-light leading-[1.08] text-white/85 sm:text-[32px]">
                        STEP BY STEP
                      </span>
                    </h2>
                    <p className="mt-4 max-w-[520px] text-[13.5px] leading-[1.6] text-white/75">
                      Illustrated guides walk you through Wudu, Ghusl, Salah,
                      Salat al-Tasbih and Salat al-Janaza — every step in
                      Arabic, English and Urdu.
                    </p>

                    <StaggerContainer staggerChildren={0.08}>
                      <ul className="mt-7 divide-y divide-white/15 border-b border-white/15">
                        {GUIDE_STEPS.map((step) => {
                          const isHighlighted = activeGuide === step.focus;
                          return (
                            <StaggerItem key={step.number}>
                              <li>
                                <motion.button
                                  type="button"
                                  onMouseEnter={() => setActiveGuide(step.focus)}
                                  onClick={() => setActiveGuide(step.focus)}
                                  whileHover={{ x: 4 }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 350,
                                    damping: 26,
                                  }}
                                  className={`flex w-full items-center gap-3.5 py-3.5 text-left transition-colors duration-200 cursor-pointer ${
                                    isHighlighted
                                      ? "text-white"
                                      : "text-white/80 hover:text-white"
                                  }`}
                                >
                                  <span
                                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-transform duration-200 ${
                                      isHighlighted
                                        ? "scale-110 bg-[#E5C56B] text-[#0B4B37]"
                                        : "bg-[#C8A84E] text-[#0B4B37]"
                                    }`}
                                  >
                                    {step.number}
                                  </span>
                                  <span className="text-[13px] leading-snug sm:text-[13.5px]">
                                    <strong className="font-semibold text-white">
                                      {step.title}
                                    </strong>{" "}
                                    <span className="text-white/70">
                                      — {step.detail}
                                    </span>
                                  </span>
                                </motion.button>
                              </li>
                            </StaggerItem>
                          );
                        })}
                      </ul>
                    </StaggerContainer>
                  </FadeInUp>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>

        {/* 5. WHOLE DEEN SECTION */}
        <section id="explore" className="py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-y-12 lg:grid-cols-12 lg:gap-5">
              {/* Left Heading + 3×3 Tile Grid */}
              <div className="lg:col-span-6">
                <FadeInUp>
                  <h2 className="uppercase tracking-tight text-[#0B4B37]">
                    <RevealText
                      delay={0.04}
                      className="text-[28px] font-extrabold leading-[1.06] sm:text-[34px]"
                    >
                      ONE APP FOR
                    </RevealText>
                    <span className="mt-0.5 block text-[26px] font-normal leading-[1.08] text-[#4A5650] sm:text-[32px]">
                      YOUR WHOLE DEEN
                    </span>
                  </h2>
                  <p className="mt-3.5 max-w-[460px] text-[13.5px] leading-[1.6] text-[#5F6A64]">
                    Beyond daily prayer, explore guides and tools for every
                    season of life — from Hajj and Zakat to naming your child.
                  </p>
                </FadeInUp>

                <StaggerContainer
                  staggerChildren={0.05}
                  className="mt-7 grid grid-cols-3 gap-3"
                >
                  {DEEN_TILES.map((tile) => (
                    <StaggerItem key={tile.title}>
                      <motion.div
                        whileHover={{ y: -4, scale: 1.02 }}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 22,
                        }}
                        className={`flex h-full min-h-[80px] flex-col justify-center rounded-[10px] px-4 py-3.5 transition-shadow duration-200 hover:shadow-md ${tile.bg}`}
                      >
                        <span className="text-[11.5px] font-bold leading-tight tracking-tight text-[#0B4B37] sm:text-[12px] whitespace-nowrap">
                          {tile.title}
                        </span>
                        <span className="mt-1 text-[10px] leading-tight text-[#4E5C56]">
                          {tile.subtitle}
                        </span>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>

              {/* Right Tightly Overlapping Alarms & Categories Phones */}
              <div className="relative mx-auto flex w-full max-w-[480px] items-start justify-center lg:col-span-6 lg:max-w-none lg:justify-end">
                <ParallaxPhone
                  offsetY={[16, -16]}
                  initialX={-14}
                  float
                  floatDuration={6.1}
                  floatDistance={6}
                  floatDelay={0.2}
                  className="relative z-20 mt-10 w-[50%] max-w-[265px] xl:max-w-[300px] sm:mt-12"
                >
                  <Image
                    src={withBasePath("/images/phone-alarms.png")}
                    alt="Hidayah Pro prayer Alarms screen with individual Fard, Nafl and custom Azan toggles"
                    width={373}
                    height={717}
                    style={{ aspectRatio: "373 / 717" }}
                    className="phone-shadow h-auto w-full select-none"
                  />
                </ParallaxPhone>

                <ParallaxPhone
                  offsetY={[-16, 14]}
                  delay={0.14}
                  initialX={14}
                  float
                  floatDuration={6.5}
                  floatDistance={6}
                  floatDelay={1.6}
                  className="relative z-10 -ml-14 w-[50%] max-w-[265px] xl:max-w-[300px] sm:-ml-16"
                >
                  <Image
                    src={withBasePath("/images/phone-categories.png")}
                    alt="Hidayah Pro All Categories sheet showing Masjids, Hajj, Umrah, Zakat, Kids, Hijri Calendar, Baby Names, Seerat-un-Nabi and Islamy Kitab"
                    width={373}
                    height={717}
                    style={{ aspectRatio: "373 / 717" }}
                    className="phone-shadow h-auto w-full select-none"
                  />
                </ParallaxPhone>
              </div>
            </div>
          </div>
        </section>

        {/* 6. WHY MUSLIMS CHOOSE HIDAYAH PRO + QURAN VERSE BANNER */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            {/* 3-column header matching exact PDF column alignment */}
            <FadeInUp className="grid grid-cols-1 items-end gap-5 md:grid-cols-3">
              <h2 className="uppercase tracking-tight text-[#0B4B37] md:col-span-2">
                <RevealText
                  delay={0.04}
                  className="text-[26px] font-extrabold leading-[1.06] sm:text-[32px]"
                >
                  WHY MUSLIMS
                </RevealText>
                <RevealText
                  delay={0.1}
                  className="text-[26px] font-extrabold leading-[1.06] sm:text-[32px]"
                >
                  CHOOSE HIDAYAH PRO
                </RevealText>
              </h2>
              <p className="text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.06em] text-[#4A5650] md:text-left">
                <span className="block">MADE WITH CARE, CHECKED</span>
                <span className="block">WITH CARE</span>
              </p>
            </FadeInUp>

            <StaggerContainer className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {WHY_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <StaggerItem key={card.title}>
                    <SmoothCard className="h-full">
                      <article
                        className={`group flex h-full flex-col rounded-[18px] p-6 transition-shadow duration-300 hover:shadow-[0_14px_28px_rgba(11,75,55,0.08)] sm:p-8 lg:p-9 ${card.bgClass}`}
                      >
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0B4B37]/45 text-[#0B4B37] transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-[17px] w-[17px]" strokeWidth={1.6} />
                        </span>
                        <h3 className="mt-12 text-[13px] font-extrabold uppercase tracking-[0.03em] text-[#0B4B37]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.6] text-[#45544E]">
                          {card.description}
                        </p>
                      </article>
                    </SmoothCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Quran Verse Banner */}
            <FadeInUp delay={0.08}>
              <div className="emerald-surface mt-5 rounded-[22px] px-6 py-12 text-center text-white sm:py-14">
                <motion.p
                  dir="rtl"
                  lang="ar"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, ease: STANDARD_EASE }}
                  className="font-arabic text-[30px] font-normal leading-[1.65] text-[#E5C56B] sm:text-[40px]"
                >
                  أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.16,
                    ease: STANDARD_EASE,
                  }}
                  className="mt-3 font-serif text-[18px] italic leading-[1.45] text-white/90 sm:text-[22px]"
                >
                  “Surely, in the remembrance of Allah do hearts find rest.”
                </motion.p>
                <div className="mt-4 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E5C56B]/80">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.28,
                      ease: STANDARD_EASE,
                    }}
                    className="h-px w-8 origin-right bg-[#E5C56B]/40"
                  />
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.26,
                      ease: STANDARD_EASE,
                    }}
                  >
                    Surah Ar-Ra&apos;d · 13:28
                  </motion.span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.28,
                      ease: STANDARD_EASE,
                    }}
                    className="h-px w-8 origin-left bg-[#E5C56B]/40"
                  />
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>

        {/* 7. FAQ SECTION */}
        <section id="faq" className="py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-5">
              <FadeInUp className="lg:col-span-4">
                <h2 className="uppercase tracking-tight text-[#0B4B37]">
                  <RevealText
                    delay={0.04}
                    className="text-[26px] font-extrabold leading-[1.06] sm:text-[32px]"
                  >
                    QUESTIONS,
                  </RevealText>
                  <span className="mt-0.5 block text-[26px] font-normal leading-[1.08] text-[#4A5650] sm:text-[32px]">
                    ANSWERED
                  </span>
                </h2>
              </FadeInUp>

              <StaggerContainer
                staggerChildren={0.07}
                className="space-y-2.5 lg:col-span-8"
              >
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <StaggerItem key={item.q}>
                      <div className="overflow-hidden rounded-[10px] bg-white">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                        >
                          <span className="text-[13.5px] font-semibold text-[#0B4B37]">
                            {item.q}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{
                              duration: 0.28,
                              ease: STANDARD_EASE,
                            }}
                            className="shrink-0 text-[#0B4B37]/30"
                          >
                            <ChevronDown className="h-4 w-4" />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.3,
                                ease: STANDARD_EASE,
                              }}
                              className="overflow-hidden"
                            >
                              <p className="px-6 pb-4 pt-0 text-[13px] leading-[1.6] text-[#5F6A64]">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* 8. BOTTOM CTA BANNER */}
        <section id="download" className="pb-12 pt-4 sm:pb-16">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <FadeInUp>
              <div className="emerald-surface overflow-hidden rounded-[24px] px-8 pt-10 pb-0 text-white sm:px-14 sm:pt-14">
                <div className="grid grid-cols-1 items-end gap-y-10 lg:grid-cols-12 lg:gap-5">
                  <FadeInUp delay={0.1} className="lg:col-span-7 lg:pb-14">
                    <h2 className="uppercase tracking-tight text-white">
                      <RevealText
                        delay={0.05}
                        className="text-[30px] font-extrabold leading-[1.06] sm:text-[38px]"
                      >
                        BEGIN YOUR
                      </RevealText>
                      <span className="mt-0.5 block text-[28px] font-light leading-[1.08] text-white/90 sm:text-[36px]">
                        JOURNEY TODAY
                      </span>
                    </h2>
                    <p className="mt-3.5 max-w-[480px] text-[13.5px] leading-[1.6] text-white/80">
                      Download Hidayah Pro and keep your Salah, Dhikr and
                      learning close — every single day.
                    </p>

                    <StoreButtons className="mt-6" />
                  </FadeInUp>

                  <div className="flex justify-center lg:col-span-5 lg:justify-end">
                    <motion.div
                      initial={{ opacity: 0, y: 56 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.85, ease: STANDARD_EASE }}
                      className="w-[265px] sm:w-[310px] lg:w-[350px] xl:w-[385px]"
                    >
                      <Image
                        src={withBasePath("/images/phone-cta-home.png")}
                        alt="Hidayah Pro mobile screen preview showing Maghrib countdown and daily prayers"
                        width={464}
                        height={552}
                        style={{ aspectRatio: "464 / 552" }}
                        className="phone-shadow-dark block h-auto w-full select-none align-bottom"
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
