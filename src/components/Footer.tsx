import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#EAE6DB] bg-[#F8F3E8]">
      <div className="mx-auto w-full max-w-[1440px] flex flex-col items-start justify-between gap-3 px-4 py-6 text-[12.5px] text-[#5F6A64] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          © 2026 Hidayah Pro · Crafted by{" "}
          <strong className="font-semibold text-[#0B4B37] underline underline-offset-2">
            Stratix Solutions
          </strong>
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          <Link
            href="/privacy"
            className="underline decoration-[#B9B3A5] underline-offset-2 transition-colors hover:text-[#0B4B37] hover:decoration-[#0B4B37]"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="underline decoration-[#B9B3A5] underline-offset-2 transition-colors hover:text-[#0B4B37] hover:decoration-[#0B4B37]"
          >
            Terms
          </Link>
          <a
            href="mailto:stratixsolutions2@gmail.com"
            className="underline decoration-[#B9B3A5] underline-offset-2 transition-colors hover:text-[#0B4B37] hover:decoration-[#0B4B37]"
          >
            stratixsolutions2@gmail.com
          </a>
        </nav>
      </div>
    </footer>
  );
}
