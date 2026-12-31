"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useState } from "react";
import { STANDARD_EASE } from "@/components/MotionPrimitives";
import type {
  DownloadSeriesPoint,
  LanguageItem,
  PlatformFilter,
  PrayerPeakItem,
  RatingBucket,
} from "./dashboardData";
import { formatCompactNumber } from "./dashboardData";

interface DownloadsAreaChartProps {
  data: DownloadSeriesPoint[];
  platformFilter: PlatformFilter;
  metricMode: "downloads" | "active";
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export function DownloadsAreaChart({
  data,
  platformFilter,
  metricMode,
}: DownloadsAreaChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const width = 680;
  const height = 250;
  const padLeft = 48;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 34;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const getSeriesMax = () => {
    if (metricMode === "active") {
      return Math.max(...data.map((d) => d.activeUsers), 1) * 1.12;
    }
    if (platformFilter === "android") {
      return Math.max(...data.map((d) => d.android), 1) * 1.18;
    }
    if (platformFilter === "ios") {
      return Math.max(...data.map((d) => d.ios), 1) * 1.18;
    }
    return Math.max(...data.map((d) => d.android + d.ios), 1) * 1.14;
  };

  const maxVal = getSeriesMax();
  const xFor = (idx: number) =>
    data.length <= 1
      ? padLeft + innerW / 2
      : padLeft + (idx / (data.length - 1)) * innerW;
  const yFor = (val: number) => padTop + innerH - (val / maxVal) * innerH;

  const yTicks = [0, 0.25, 0.5, 0.75, 1];
  const baseLineY = padTop + innerH;

  const androidPts = data.map((d, i) => ({ x: xFor(i), y: yFor(d.android) }));
  const iosPts = data.map((d, i) => ({ x: xFor(i), y: yFor(d.ios) }));
  const totalPts = data.map((d, i) => ({
    x: xFor(i),
    y: yFor(d.android + d.ios),
  }));
  const activePts = data.map((d, i) => ({
    x: xFor(i),
    y: yFor(d.activeUsers),
  }));

  const androidPath = buildSmoothPath(androidPts);
  const iosPath = buildSmoothPath(iosPts);
  const totalPath = buildSmoothPath(totalPts);
  const activePath = buildSmoothPath(activePts);

  const areaFromPath = (linePath: string, pts: { x: number; y: number }[]) =>
    pts.length > 0
      ? `${linePath} L ${pts[pts.length - 1].x} ${baseLineY} L ${pts[0].x} ${baseLineY} Z`
      : "";

  const activeIdx = hoverIndex ?? data.length - 1;
  const activeDatum = data[activeIdx];
  const activeX = xFor(activeIdx);

  return (
    <div className="relative w-full">
      {/* Selected Point Readout Strip */}
      {activeDatum && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#EAE6DB] bg-[#FDFBF6] px-3.5 py-2 text-[12px]">
          <div className="flex items-center gap-2 font-semibold text-[#0B4B37]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#C8A84E]" />
            <span>{activeDatum.label}</span>
            {hoverIndex === null && (
              <span className="rounded-full bg-[#DFE9E0] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0B4B37]">
                Latest
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            {metricMode === "downloads" ? (
              <>
                {(platformFilter === "all" || platformFilter === "android") && (
                  <span className="flex items-center gap-1.5 text-[#45544E]">
                    <span className="h-2 w-2 rounded-full bg-[#0B4B37]" />
                    Play:{" "}
                    <strong className="text-[#0B4B37]">
                      {activeDatum.android.toLocaleString("en-US")}
                    </strong>
                  </span>
                )}
                {(platformFilter === "all" || platformFilter === "ios") && (
                  <span className="flex items-center gap-1.5 text-[#45544E]">
                    <span className="h-2 w-2 rounded-full bg-[#C8A84E]" />
                    iOS:{" "}
                    <strong className="text-[#0B4B37]">
                      {activeDatum.ios.toLocaleString("en-US")}
                    </strong>
                  </span>
                )}
                {platformFilter === "all" && (
                  <span className="text-[#5F6A64]">
                    Total:{" "}
                    <strong className="text-[#0B4B37]">
                      {(activeDatum.android + activeDatum.ios).toLocaleString(
                        "en-US"
                      )}
                    </strong>
                  </span>
                )}
              </>
            ) : (
              <span className="flex items-center gap-1.5 text-[#45544E]">
                <span className="h-2 w-2 rounded-full bg-[#0B4B37]" />
                Daily Active Users:{" "}
                <strong className="text-[#0B4B37]">
                  {activeDatum.activeUsers.toLocaleString("en-US")}
                </strong>
              </span>
            )}
          </div>
        </div>
      )}

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-[235px] w-full min-w-[440px] select-none"
          role="img"
          aria-label={
            metricMode === "downloads"
              ? "App downloads trend chart"
              : "Active users trend chart"
          }
          onMouseLeave={() => setHoverIndex(null)}
        >
          <defs>
            <linearGradient id="emeraldAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B4B37" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0B4B37" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="goldAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C8A84E" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#C8A84E" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {yTicks.map((t) => {
            const y = padTop + innerH - t * innerH;
            const val = Math.round(maxVal * t);
            return (
              <g key={t}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#EAE6DB"
                  strokeDasharray={t === 0 ? undefined : "4 4"}
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#7A847E] text-[10px]"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {formatCompactNumber(val)}
                </text>
              </g>
            );
          })}

          {/* Hover Guide Line */}
          <line
            x1={activeX}
            y1={padTop}
            x2={activeX}
            y2={baseLineY}
            stroke="#0B4B37"
            strokeOpacity={0.18}
            strokeDasharray="3 3"
            strokeWidth={1.2}
          />

          {/* Curves */}
          {metricMode === "active" ? (
            <>
              <motion.path
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
                d={areaFromPath(activePath, activePts)}
                fill="url(#emeraldAreaGrad)"
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, ease: STANDARD_EASE }}
                d={activePath}
                fill="none"
                stroke="#0B4B37"
                strokeWidth={2.6}
                strokeLinecap="round"
              />
              <circle
                cx={activePts[activeIdx]?.x ?? 0}
                cy={activePts[activeIdx]?.y ?? 0}
                r={5.5}
                fill="#0B4B37"
                stroke="#F8F3E8"
                strokeWidth={2.2}
              />
            </>
          ) : (
            <>
              {platformFilter === "all" && (
                <path
                  d={totalPath}
                  fill="none"
                  stroke="#0B4B37"
                  strokeOpacity={0.2}
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
              )}

              {(platformFilter === "all" || platformFilter === "android") && (
                <>
                  <motion.path
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.45 }}
                    d={areaFromPath(androidPath, androidPts)}
                    fill="url(#emeraldAreaGrad)"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.75, ease: STANDARD_EASE }}
                    d={androidPath}
                    fill="none"
                    stroke="#0B4B37"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  <circle
                    cx={androidPts[activeIdx]?.x ?? 0}
                    cy={androidPts[activeIdx]?.y ?? 0}
                    r={5}
                    fill="#0B4B37"
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                </>
              )}

              {(platformFilter === "all" || platformFilter === "ios") && (
                <>
                  <motion.path
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.45 }}
                    d={areaFromPath(iosPath, iosPts)}
                    fill="url(#goldAreaGrad)"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.08,
                      ease: STANDARD_EASE,
                    }}
                    d={iosPath}
                    fill="none"
                    stroke="#C8A84E"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  <circle
                    cx={iosPts[activeIdx]?.x ?? 0}
                    cy={iosPts[activeIdx]?.y ?? 0}
                    r={5}
                    fill="#C8A84E"
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                </>
              )}
            </>
          )}

          {/* X-Axis Labels */}
          {data.map((d, i) => (
            <text
              key={`${d.label}-${i}`}
              x={xFor(i)}
              y={height - 10}
              textAnchor="middle"
              className={`text-[10.5px] transition-colors ${
                i === activeIdx
                  ? "fill-[#0B4B37] font-bold"
                  : "fill-[#7A847E] font-medium"
              }`}
            >
              {d.label}
            </text>
          ))}

          {/* Interactive Hit Targets */}
          {data.map((d, i) => {
            const segW = innerW / Math.max(data.length - 1, 1);
            const rx = Math.max(padLeft, xFor(i) - segW / 2);
            return (
              <rect
                key={`hit-${d.label}-${i}`}
                x={rx}
                y={padTop}
                width={segW}
                height={innerH + padBottom}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIndex(i)}
                onFocus={() => setHoverIndex(i)}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function RatingDistributionBars({
  buckets,
}: {
  buckets: RatingBucket[];
}) {
  return (
    <div className="space-y-2.5">
      {buckets.map((bucket) => (
        <div key={bucket.stars} className="flex items-center gap-3">
          <span className="flex w-10 shrink-0 items-center gap-1 text-[12px] font-semibold text-[#0B4B37] tabular-nums">
            {bucket.stars}
            <Star
              className="h-3.5 w-3.5 fill-[#C8A84E] text-[#C8A84E]"
              strokeWidth={1.5}
            />
          </span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#EFECE3]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(bucket.percentage, 1)}%` }}
              transition={{ duration: 0.65, ease: STANDARD_EASE }}
              className={`h-full rounded-full ${
                bucket.stars >= 4
                  ? "bg-[#0B4B37]"
                  : bucket.stars === 3
                    ? "bg-[#C8A84E]"
                    : "bg-[#B88B4A]"
              }`}
            />
          </div>
          <span className="w-10 shrink-0 text-right text-[11.5px] font-semibold text-[#0B4B37] tabular-nums">
            {bucket.percentage}%
          </span>
          <span className="hidden w-14 shrink-0 text-right text-[11px] text-[#5F6A64] tabular-nums sm:inline">
            {formatCompactNumber(bucket.count)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function LanguageDonutChart({ items }: { items: LanguageItem[] }) {
  const [selectedCode, setSelectedCode] = useState<string>(items[0]?.code ?? "EN");
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const selected =
    items.find((item) => item.code === selectedCode) ?? items[0];

  let accumulatedOffset = 0;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
      <div className="relative flex h-[150px] w-[150px] shrink-0 items-center justify-center">
        <svg viewBox="0 0 150 150" className="h-full w-full -rotate-90">
          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke="#EFECE3"
            strokeWidth="18"
          />
          {items.map((item) => {
            const segmentLen = (item.share / 100) * circumference;
            const dashArray = `${Math.max(segmentLen - 2, 0)} ${circumference}`;
            const dashOffset = -accumulatedOffset;
            accumulatedOffset += segmentLen;
            const isSelected = selected?.code === item.code;
            return (
              <circle
                key={item.code}
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth={isSelected ? 21 : 17}
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setSelectedCode(item.code)}
                onClick={() => setSelectedCode(item.code)}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[24px] font-extrabold leading-none text-[#0B4B37] tabular-nums">
            {selected?.share}%
          </span>
          <span className="mt-1 text-[11px] font-semibold text-[#5F6A64]">
            {selected?.name}
          </span>
        </div>
      </div>

      <div className="w-full flex-1 space-y-2">
        {items.map((item) => {
          const isSelected = selected?.code === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onMouseEnter={() => setSelectedCode(item.code)}
              onClick={() => setSelectedCode(item.code)}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                isSelected
                  ? "border-[#0B4B37]/30 bg-[#F8F3E8]"
                  : "border-transparent hover:bg-[#FDFBF6]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[12.5px] font-semibold text-[#0B4B37]">
                  {item.name}
                </span>
                <span className="text-[11px] text-[#5F6A64]">
                  {item.nativeLabel}
                </span>
              </span>
              <span className="flex items-center gap-2 tabular-nums">
                <span className="text-[11px] text-[#5F6A64]">
                  {formatCompactNumber(item.users)}
                </span>
                <span className="rounded-md bg-[#DFE9E0] px-1.5 py-0.5 text-[11px] font-bold text-[#0B4B37]">
                  {item.share}%
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PrayerActivityBars({ items }: { items: PrayerPeakItem[] }) {
  const [activeName, setActiveName] = useState<string>("Maghrib");
  const active = items.find((i) => i.name === activeName) ?? items[3];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 items-end gap-2.5 rounded-[18px] bg-[#F8F3E8] p-4 sm:gap-4 sm:p-5">
        {items.map((item) => {
          const isActive = item.name === activeName;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveName(item.name)}
              onMouseEnter={() => setActiveName(item.name)}
              className="group flex flex-col items-center cursor-pointer"
            >
              <span className="mb-2 text-[11px] font-bold text-[#0B4B37] tabular-nums">
                {formatCompactNumber(item.activeUsers)}
              </span>
              <div className="flex h-[132px] w-full max-w-[54px] items-end rounded-xl bg-[#EAE6DB]/65 p-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${item.intensity}%` }}
                  transition={{ duration: 0.65, ease: STANDARD_EASE }}
                  className={`w-full rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-[#0B4B37]"
                      : "bg-[#0B4B37]/45 group-hover:bg-[#0B4B37]/70"
                  }`}
                />
              </div>
              <span
                className={`mt-2.5 text-[12px] font-bold ${
                  isActive ? "text-[#0B4B37]" : "text-[#4A5650]"
                }`}
              >
                {item.name}
              </span>
              <span className="text-[10.5px] text-[#5F6A64] tabular-nums">
                {item.time}
              </span>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D4E1D6] bg-[#DFE9E0]/65 px-4 py-3 text-[12.5px]">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0B4B37] text-[10px] font-bold text-[#F3DC8E]">
              {active.name[0]}
            </span>
            <span className="font-semibold text-[#0B4B37]">
              {active.name} Window ({active.time})
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <span className="text-[#45544E]">
              Active users:{" "}
              <strong className="text-[#0B4B37]">
                {active.activeUsers.toLocaleString("en-US")}
              </strong>
            </span>
            <span className="text-[#45544E]">
              Azan alarms delivered:{" "}
              <strong className="text-[#0B4B37]">
                {active.azanDeliveries.toLocaleString("en-US")}
              </strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
