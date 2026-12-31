"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { STANDARD_EASE } from "./MotionPrimitives";
import { withBasePath } from "@/lib/basePath";

const NAV_ITEMS = [
  { id: "features", label: "Features", href: "/#features" },
  { id: "guides", label: "Guides", href: "/#guides" },
  { id: "explore", label: "Explore", href: "/#explore" },
  { id: "faq", label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState("features");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: STANDARD_EASE }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F3E8]/95 backdrop-blur-md border-b border-[#EAE6DB]"
          : "bg-[#F8F3E8] border-b border-transparent"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] flex h-[74px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Hidayah Pro home"
          className="flex items-center shrink-0 transition-opacity hover:opacity-85"
        >
          <Image
            src={withBasePath("/images/logo.png")}
            alt="Hidayah Pro"
            width={142}
            height={31}
            priority
            className="h-[30px] w-auto object-contain"
          />
        </Link>

        {/* Center pill navigation (desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-2 rounded-full border border-[#EAE3D2] bg-[#FDFBF6] px-2 py-1.5 shadow-[0_6px_20px_rgba(11,75,55,0.06)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => isHome && setActiveId(item.id)}
                className={`relative rounded-full px-5 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-[#4A5650] hover:text-[#134A37]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#134A37]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className="hidden sm:block"
          >
            <Link
              href="/#download"
              className="inline-flex items-center justify-center rounded-full bg-[#134A37] px-7 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-200 hover:bg-[#0C3829]"
            >
              Download App
            </Link>
          </motion.div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-[8px] bg-[#F0EDE4] text-[#0B4B37] transition-colors hover:bg-[#E5E0D3]"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: STANDARD_EASE }}
            className="overflow-hidden border-t border-[#EAE6DB] bg-[#F8F3E8] md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto w-full max-w-[1440px] flex flex-col gap-1 px-4 py-4 sm:px-6 lg:px-8"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      if (isHome) setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#0B4B37] text-white"
                        : "text-[#0B4B37] hover:bg-[#F0EDE4]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/#download"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#0B4B37] px-5 py-2.5 text-sm font-medium text-white"
              >
                Download App
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
