"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const ROTATE_MS = 14000;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const apps = [
  {
    id: "easymart-lite",
    name: "EasyMart Lite",
    tagline: "نظام نقاط البيع والمخزون للمحلات الصغيرة والمتوسطة — كاشير واحد، باركود، وإغلاق اليومية",
    tags: ["سوبرماركت", "POS", "Lite"],
    price: "12,000 دج",
    color: "from-cyan-500 to-violet-600",
    accentColor: "cyan",
    href: `${basePath}/easymart`,
    downloadUrl: "https://www.mediafire.com/file/fyupz12p4asjj1k/EasyMart-Lite_Setup_v1.00.exe/file",
    slug: "easymart#lite",
    urlLabel: "nexorastudio / easymart — Lite",
  },
  {
    id: "easymart-pro",
    name: "EasyMart Pro",
    tagline: "نظام سوبرماركت متكامل بكاشيرات متعددة، AI، تطبيق أندرويد، وإدارة مخزن مع سيرفر محلي",
    tags: ["سوبرماركت", "Multi-Caisse", "AI", "Pro"],
    price: "17,000 دج",
    color: "from-violet-500 to-fuchsia-600",
    accentColor: "violet",
    href: `${basePath}/easymart`,
    downloadUrl: "https://www.mediafire.com/file/dv41eu6van1l5nz/EasyMart-Pro_Setup_v1.00.exe/file",
    slug: "easymart#pro",
    urlLabel: "nexorastudio / easymart — Pro",
  },
  {
    id: "easyrepair",
    name: "EasyRepair",
    tagline: "نظام إدارة محلات إصلاح الأجهزة الإلكترونية — تذاكر، قطع غيار، POS، زبائن، ورواتب",
    tags: ["إصلاح", "Repair Queue", "Spare Parts"],
    price: "15,000 دج",
    color: "from-emerald-500 to-teal-500",
    accentColor: "emerald",
    href: `${basePath}/easyrepair`,
    downloadUrl: "https://www.mediafire.com/file/1y2g5rws8jc3360/EasyRepair+Setup+v1.00.exe/file",
    slug: "easyrepair",
    urlLabel: "nexorastudio / easyrepair",
  },
];

export const desktopApps = apps; // keep named export for any external consumers

export default function DesktopApps() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || apps.length <= 1) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % apps.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [paused]);

  const goTo = (index: number) => {
    setActive((index + apps.length) % apps.length);
    setPaused(true);
  };

  const current = apps[active];

  // accent helpers
  const accentProgress =
    current.accentColor === "cyan"
      ? "from-cyan-500 to-violet-600"
      : current.accentColor === "violet"
      ? "from-violet-500 to-fuchsia-600"
      : "from-emerald-500 to-teal-500";

  const accentDot =
    current.accentColor === "cyan"
      ? "bg-cyan-400"
      : current.accentColor === "violet"
      ? "bg-violet-400"
      : "bg-emerald-400";

  const accentTag =
    current.accentColor === "cyan"
      ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-300"
      : current.accentColor === "violet"
      ? "border-violet-400/30 bg-violet-500/10 text-violet-300"
      : "border-emerald-400/30 bg-emerald-500/10 text-emerald-300";

  const accentBtn =
    current.accentColor === "cyan"
      ? "bg-gradient-to-r from-cyan-500 to-violet-600 shadow-cyan-500/25"
      : current.accentColor === "violet"
      ? "bg-gradient-to-r from-violet-500 to-fuchsia-600 shadow-violet-500/25"
      : "bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/25";

  return (
    <section
      id="desktop-apps"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/5 py-16 sm:py-28"
    >
      <div className="orb right-[-10rem] top-1/4 h-96 w-96 bg-cyan-500/15" />
      <div className="orb left-[-10rem] bottom-1/4 h-96 w-96 bg-violet-600/20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            برامج سطح المكتب • Desktop Solutions
          </div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            برمجيات قوية{" "}
            <span className="text-gradient">لإدارة أعمالك</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-400 leading-relaxed">
            حلول سطح مكتب مخصصة للأداء العالي، تعمل بالكامل بدون إنترنت، مصممة للمحلات والمتاجر والمشاغل.
          </p>
        </div>

        {/* ── Showcase viewer ── */}
        <div
          className="mt-14 mx-auto max-w-6xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c18] shadow-[0_0_80px_rgba(139,92,246,0.12)]">

            {/* Browser chrome */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              {/* Traffic lights */}
              <div className="flex shrink-0 gap-1.5">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>

              {/* Address bar */}
              <div className="mx-2 flex flex-1 min-w-0 items-center justify-center rounded-lg bg-black/30 px-4 py-1.5 text-xs text-zinc-400">
                <span className="hidden sm:inline text-zinc-500 shrink-0">nexorastudio.app/</span>
                <span className="font-mono truncate">{current.slug}</span>
              </div>

              {/* Open button */}
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10"
              >
                فتح
                <svg viewBox="0 0 24 24" className="h-3 w-3 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            </div>

            {/* iframes */}
            <div className="relative h-[480px] sm:h-[620px] lg:h-[700px]">
              {apps.map((app, i) => (
                <iframe
                  key={app.id}
                  src={app.href}
                  title={app.name}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
                    i === active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />
              ))}

              {/* Progress bar */}
              {apps.length > 1 && (
                <div className="absolute inset-x-0 top-0 h-0.5 bg-white/10">
                  <div
                    key={active}
                    className={`h-full origin-left bg-gradient-to-r ${accentProgress}`}
                    style={{
                      animation: `showcase-fill ${ROTATE_MS}ms linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Info */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-semibold text-white">{current.name}</h3>
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-2.5 py-0.5 text-xs ${accentTag}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-1 text-sm text-zinc-400">{current.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${accentProgress} px-3 py-1 text-xs font-semibold text-white shadow-lg`}>
                  ترخيص دائم • {current.price}
                </span>
                <a
                  href={current.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-slate-950 shadow-md hover:bg-zinc-200 transition-all hover:scale-105"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v13m0 0-4-4m4 4 4-4M3 20h18" />
                  </svg>
                  تحميل {current.name} مجاناً
                </a>
                <Link
                  href={current.href}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300 hover:bg-white/10 transition-colors"
                >
                  صفحة التفاصيل ←
                </Link>
              </div>
            </div>

            {/* Nav controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? "تشغيل التبديل" : "إيقاف التبديل مؤقتًا"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:bg-white/10"
              >
                {paused ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="currentColor">
                    <path d="M7 5.5v13a1 1 0 0 0 1.5.9l11-6.5a1 1 0 0 0 0-1.8l-11-6.5A1 1 0 0 0 7 5.5Z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                )}
              </button>
              <button
                onClick={() => goTo(active - 1)}
                aria-label="السابق"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:bg-white/10"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              <button
                onClick={() => goTo(active + 1)}
                aria-label="التالي"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:bg-white/10"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
              {/* Dots */}
              <div className="flex items-center gap-2">
                {apps.map((app, i) => (
                  <button
                    key={app.id}
                    onClick={() => goTo(i)}
                    aria-label={`إظهار ${app.name}`}
                    className={`h-2 rounded-full transition-all ${
                      i === active
                        ? `w-6 bg-gradient-to-r ${accentProgress}`
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── App cards strip ── */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {apps.map((app, i) => (
            <div
              key={app.id}
              onClick={() => goTo(i)}
              className={`group text-right rounded-2xl border p-5 backdrop-blur transition-all duration-200 cursor-pointer ${
                i === active
                  ? "border-white/20 bg-white/[0.06]"
                  : "border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      i === active ? accentDot : "bg-white/20"
                    }`}
                  />
                  <span className="text-sm font-semibold text-white">{app.name}</span>
                </div>
                <span className={`inline-block rounded-full bg-gradient-to-r ${app.color} px-2.5 py-0.5 text-xs font-semibold text-white`}>
                  {app.price}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-500 line-clamp-2">{app.tagline}</p>
              <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-white/5">
                <Link
                  href={app.href}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  صفحة البرنامج ←
                </Link>
                <a
                  href={app.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v13m0 0-4-4m4 4 4-4M3 20h18" />
                  </svg>
                  تحميل
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Custom app banner */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-950/30 via-transparent to-cyan-950/30 p-6 sm:flex-row">
          <div>
            <h5 className="font-semibold text-white">هل تحتاج برنامج سطح مكتب مخصص لنشاطك؟</h5>
            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
              يمكننا إضافة مميزات مخصصة، ربط موازين إلكترونية، أو بناء برنامج كامل يلبي طبيعة نشاطك بدقة.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-zinc-200 sm:text-sm"
          >
            تواصل لطلب برنامج مخصص
          </Link>
        </div>

      </div>
    </section>
  );
}
