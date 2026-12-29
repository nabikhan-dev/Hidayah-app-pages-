"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.nabi12.NoorTasbeeh";

interface StoreButtonsProps {
  className?: string;
}

const BUTTON_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 24,
};

export function StoreButtons({ className = "" }: StoreButtonsProps) {
  const [showIosNotice, setShowIosNotice] = useState(false);

  const handleIosClick = () => {
    setShowIosNotice(true);
    window.setTimeout(() => setShowIosNotice(false), 3200);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="flex flex-wrap items-center gap-3">
        <motion.button
          type="button"
          onClick={handleIosClick}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={BUTTON_SPRING}
          aria-label="Hidayah Pro on the Apple App Store — coming soon"
          className="group inline-flex min-w-[168px] items-center gap-3 rounded-full bg-[#FAFBF9] py-2.5 pl-4 pr-7 text-left text-[#123E2F] transition-shadow duration-200 hover:shadow-md cursor-pointer"
        >
          <svg
            aria-hidden="true"
            width="18"
            height="22"
            viewBox="0 0 814 1000"
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          >
            <path
              fill="#154434"
              d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"
            />
          </svg>
          <span className="leading-tight">
            <span className="block text-[10px] font-medium leading-tight text-[#2B5244]">
              Download on the
            </span>
            <span className="block text-[14px] font-bold leading-tight tracking-tight text-[#123E2F]">
              App Store
            </span>
          </span>
        </motion.button>

        <motion.a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={BUTTON_SPRING}
          aria-label="Get Hidayah Pro on Google Play"
          className="group inline-flex min-w-[168px] items-center gap-3 rounded-full bg-[#FAFBF9] py-2.5 pl-4 pr-7 text-left text-[#123E2F] transition-shadow duration-200 hover:shadow-md"
        >
          <svg
            aria-hidden="true"
            width="19"
            height="21"
            viewBox="0 0 24 24"
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          >
            <g
              fill="#154434"
              stroke="#FAFBF9"
              strokeWidth="1.15"
              strokeLinejoin="round"
            >
              <path d="M3.2 2.2 13.3 12 3.2 21.8c-.3-.3-.45-.8-.45-1.35V3.55c0-.55.15-1.05.45-1.35Z" />
              <path d="M16.95 8.5 13.3 12 3.2 2.2c.4-.35 1-.45 1.65-.1L16.95 8.5Z" />
              <path d="M13.3 12 16.95 15.5 4.85 21.9c-.65.35-1.25.25-1.65-.1L13.3 12Z" />
              <path d="M21.05 10.85c.95.5.95 1.8 0 2.3L16.95 15.5 13.3 12l3.65-3.5 4.1 2.35Z" />
            </g>
          </svg>
          <span className="leading-tight">
            <span className="block text-[10px] font-medium uppercase leading-tight text-[#2B5244]">
              GET IT ON
            </span>
            <span className="block text-[14px] font-bold leading-tight tracking-tight text-[#123E2F]">
              Google Play
            </span>
          </span>
        </motion.a>
      </div>

      <AnimatePresence>
        {showIosNotice && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#F3DC8E]/20 border border-[#C8A84E]/45 px-3 py-1 text-[11.5px] font-medium text-[#F3DC8E]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F3DC8E]" />
            iOS App Store release is coming soon — available now on Google Play.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
