"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61591467674620";
const DOWNLOAD_URL = "https://www.mediafire.com/file/97dzkt9d2eke5gc/EasyRepair_Setup_v1.00.exe/file";

// ── Core features ────────────────────────────────────────────────────────────
const features = [
  {
    title: "قائمة انتظار الإصلاحات (Repair Queue)",
    description:
      "تذاكر إصلاح مرقّمة لكل جهاز: هاتف، لاب توب، تابلت، سماعات، شاشات وأي إلكترونيات. تتبّع حالة كل إصلاح من الاستقبال حتى التسليم مع صورة الجهاز وتفاصيل العطل.",
    icon: (
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    ),
  },
  {
    title: "مخزون قطع الغيار (Spare Parts)",
    description:
      "إدارة كاملة لقطع الغيار: شاشات، بطاريات، كاميرات، لوحات أم — مع تتبع السعر والمخزون والمورد. ربط القطعة بتذكرة الإصلاح مباشرة وتنبيهات نقص المخزون.",
    icon: (
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    ),
  },
  {
    title: "نقطة بيع سريعة (POS)",
    description:
      "بيع الملحقات والإكسسوارات والقطع مباشرة من الواجهة: باركود، دفع نقدي أو بطاقة، طباعة وصل فوري، ووضع مبيعات متعددة في انتظار.",
    icon: (
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" />
    ),
  },
  {
    title: "إدارة الزبائن والديون",
    description:
      "سجل كامل لكل زبون: تاريخ الإصلاحات والمشتريات، الديون المستحقة، نقاط الولاء، وإمكانية الدفع لاحقاً مع تتبع دقيق لكل فلس.",
    icon: (
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
    ),
  },
  {
    title: "صندوق النقدية والمصاريف",
    description:
      "صندوق رقمي متكامل: فتح وإغلاق الوردية، تسجيل المصاريف اليومية (إيجار، كهرباء، قطع، رواتب)، وتقرير مطابقة نهاية اليوم.",
    icon: (
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    ),
  },
  {
    title: "إحصائيات وتحليلات متقدمة",
    description:
      "لوحة تحليلات احترافية: مبيعات ومدخولات الإصلاح، أداء الفنيين، أكثر الأعطال تكراراً، تقارير الأرباح والخسائر، ومقارنة شهرية.",
    icon: (
      <path d="M3 3v18h18M18 9l-5 5-4-4-3 3" />
    ),
  },
  {
    title: "فريق العمل والجدول الزمني",
    description:
      "إضافة فنيين وموظفين بصلاحيات مختلفة، جدولة المناوبات، وحساب الرواتب والعمولات على أساس إصلاحات كل فني.",
    icon: (
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    ),
  },
  {
    title: "طباعة وصل الإصلاح وملصق الجهاز",
    description:
      "طباعة وصل استلام احترافي للزبون مع رقم التذكرة وQR كود، وملصق بيانات يُلصق على الجهاز للتعرف عليه في أي وقت.",
    icon: (
      <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />
    ),
  },
  {
    title: "يعمل بدون إنترنت (Offline)",
    description:
      "كل بياناتك محلية وآمنة على حاسوبك. النظام يعمل 100% بدون اتصال بالإنترنت مع نسخ احتياطي بنقرة واحدة.",
    icon: (
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    ),
  },
];

// ── Repair status steps ──────────────────────────────────────────────────────
const repairSteps = [
  { num: "01", label: "استلام الجهاز",    desc: "تسجيل بيانات الزبون، الجهاز، والعطل مع صورة واستلام." },
  { num: "02", label: "التشخيص",           desc: "الفني يفحص ويحدد المشكلة ويدخل تكلفة الإصلاح للموافقة." },
  { num: "03", label: "الإصلاح وقطع الغيار", desc: "ربط القطع المستخدمة بالتذكرة وتحديث حالة الإصلاح لحظياً." },
  { num: "04", label: "الاختبار والتسليم", desc: "اختبار نهائي، طباعة الوصل، وتسليم الجهاز للزبون." },
];

// ── Device types supported ───────────────────────────────────────────────────
const deviceTypes = [
  { icon: "📱", label: "هواتف ذكية" },
  { icon: "💻", label: "لاب توب" },
  { icon: "📱", label: "تابلت" },
  { icon: "🎧", label: "سماعات" },
  { icon: "🖥️", label: "شاشات" },
  { icon: "🖨️", label: "طابعات" },
  { icon: "🕹️", label: "كونسول" },
  { icon: "⌚", label: "ساعات ذكية" },
];

export default function EasyRepairPage() {
  return (
    <div className="min-h-screen bg-[#05060b] text-white" dir="rtl">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05060b]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 gap-2 sm:gap-4 overflow-x-auto scrollbar-none">
          {/* Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 whitespace-nowrap">
            <Link href="/" className="flex items-center gap-2 group shrink-0 whitespace-nowrap">
              <Image
                src={logo}
                alt="NexoraStudio"
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
              <span className="text-xs sm:text-sm font-bold tracking-tight text-white group-hover:text-emerald-300 transition-colors whitespace-nowrap">
                NexoraStudio
              </span>
            </Link>

            <span className="text-zinc-600">/</span>

            <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
              <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-md border border-emerald-400/20 whitespace-nowrap">
                EasyRepair
              </span>
              <span className="hidden xl:inline-block text-[11px] text-zinc-400 whitespace-nowrap">
                نظام إدارة محلات إصلاح الأجهزة الإلكترونية
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm text-zinc-400 shrink-0 whitespace-nowrap">
            <a href="#workflow" className="hover:text-white transition-colors whitespace-nowrap">
              سير العمل
            </a>
            <a href="#features" className="hover:text-white transition-colors whitespace-nowrap">
              المميزات
            </a>
            <a href="#pricing" className="hover:text-white transition-colors whitespace-nowrap">
              الأسعار
            </a>
          </div>

          {/* Header Action CTA */}
          <div className="flex items-center gap-3 shrink-0 whitespace-nowrap">
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 whitespace-nowrap shrink-0"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v13m0 0-4-4m4 4 4-4M3 20h18" />
              </svg>
              <span className="whitespace-nowrap">تحميل EasyRepair</span>
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-20 text-center">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="bg-grid absolute inset-0" />
          <div className="orb left-[-10rem] top-[-8rem] h-96 w-96 bg-violet-600/25" />
          <div className="orb right-[-8rem] top-1/3 h-96 w-96 bg-emerald-500/15" />
          <div className="orb bottom-[-8rem] left-1/3 h-96 w-96 bg-cyan-500/15" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            نظام إدارة محلات الإصلاح الإلكتروني
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">EasyRepair</span>
          </h1>
          <p className="mt-2 text-2xl font-semibold text-zinc-300 sm:text-3xl">
            إيزي ريبير
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base text-zinc-400 sm:text-lg leading-relaxed">
            نظام متكامل لإدارة محل إصلاح الإلكترونيات — تذاكر الإصلاح، قطع الغيار، نقطة البيع،
            الزبائن، الرواتب، والإحصائيات. كل ما تحتاجه في برنامج واحد يعمل بدون إنترنت.
          </p>

          {/* Price */}
          <div className="mt-8 inline-flex flex-col items-center">
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-extrabold text-white">15,000 دج</span>
            </div>
            <span className="mt-1 text-sm text-emerald-400 font-semibold">
              ترخيص دائم • دفع لمرة واحدة • دون رسوم شهرية
            </span>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/30 hover:scale-105 transition-all"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v13m0 0-4-4m4 4 4-4M3 20h18" />
              </svg>
              تحميل EasyRepair — للتجربة
            </a>
            <a
              href="#pricing"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              عرض السعر والمميزات
            </a>
          </div>

          {/* Quick stats */}
          <div className="mt-14 flex flex-wrap justify-center gap-6 text-center">
            {[
              ["8+", "أنواع أجهزة مدعومة"],
              ["100%", "يعمل بدون إنترنت"],
              ["∞", "تذاكر إصلاح بلا حدود"],
              ["دائم", "ترخيص مدى الحياة"],
            ].map(([val, label]) => (
              <div key={label} className="flex flex-col items-center">
                <span className="text-2xl font-extrabold text-gradient">{val}</span>
                <span className="mt-1 text-xs text-zinc-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEVICE TYPES ──────────────────────────────────────────────────── */}
      <section className="border-t border-white/5 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-zinc-500">
            يدعم إصلاح جميع الأجهزة الإلكترونية
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {deviceTypes.map((d) => (
              <span
                key={d.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-300"
              >
                {d.icon} {d.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── REPAIR WORKFLOW ───────────────────────────────────────────────── */}
      <section id="workflow" className="relative border-t border-white/5 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold text-emerald-400">سير العمل</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              من الاستلام إلى التسليم في 4 خطوات
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {repairSteps.map((step) => (
              <div
                key={step.num}
                className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur"
              >
                <span className="text-4xl font-black text-emerald-500/20">{step.num}</span>
                <h3 className="mt-3 text-base font-bold text-white">{step.label}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID ─────────────────────────────────────────────────── */}
      <section id="features" className="relative border-t border-white/5 py-16 sm:py-24">
        <div className="orb left-[-10rem] top-1/4 h-96 w-96 bg-violet-600/15 pointer-events-none" />
        <div className="orb right-[-8rem] bottom-1/4 h-96 w-96 bg-emerald-500/10 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold text-violet-400">المميزات الكاملة</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              كل ما يحتاجه محل الإصلاح في برنامج واحد
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              بُني EasyRepair خصيصاً لمحلات إصلاح الإلكترونيات في الجزائر — من الإصلاح الأول إلى تقرير الأرباح.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur transition-all hover:border-emerald-400/30 hover:bg-white/[0.04]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {f.icon}
                  </svg>
                </div>
                <h3 className="mt-4 font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING CARD ──────────────────────────────────────────────────── */}
      <section id="pricing" className="relative border-t border-white/5 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-emerald-400">الأسعار</span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">سعر واضح. ترخيص دائم.</h2>
            <p className="mt-3 text-zinc-400">ادفع مرة واحدة واستخدم البرنامج إلى الأبد — لا اشتراكات شهرية.</p>
          </div>

          {/* Single pricing card */}
          <div className="relative rounded-3xl border border-emerald-400/50 bg-gradient-to-b from-emerald-950/30 via-[#0a0c1b] to-[#070814] p-8 sm:p-10 backdrop-blur-xl shadow-[0_0_60px_rgba(52,211,153,0.15)] ring-1 ring-emerald-400/40">

            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-1 text-xs font-bold text-slate-950 shadow-lg">
              نسخة كاملة — نسخة واحدة فقط
            </div>

            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-300">
                EasyRepair v1.0
              </span>
              <span className="text-xs text-zinc-400">لمحلات الإصلاح الإلكتروني</span>
            </div>

            <div className="my-6 border-t border-white/10 pt-6">
              <div className="flex items-baseline gap-2.5">
                <span className="text-4xl font-extrabold text-white">15,000 دج</span>
              </div>
              <div className="text-xs text-emerald-400 font-semibold mt-2">
                ترخيص دائم لجهاز واحد • دفع لمرة واحدة • دعم فني مجاني 6 أشهر
              </div>
            </div>

            <div className="space-y-3 text-sm text-zinc-300">
              <div className="font-semibold text-white mb-2">المميزات المشمولة:</div>
              {[
                "قائمة انتظار الإصلاحات بلا حدود",
                "إدارة كاملة لقطع الغيار والمخزون",
                "نقطة بيع متكاملة مع باركود وطابعة",
                "إدارة الزبائن والديون ونقاط الولاء",
                "صندوق النقدية وتقارير الوردية",
                "تقارير وإحصائيات المبيعات والإصلاحات",
                "إدارة الفريق والرواتب والمناوبات",
                "طباعة وصل الاستلام وملصق الجهاز",
                "يعمل 100% بدون إنترنت (Offline)",
                <strong key="support" className="text-white">دعم فني ومرافقة مجانية لمدة 6 أشهر عن بُعد</strong>,
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 hover:brightness-110 transition-all"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v13m0 0-4-4m4 4 4-4M3 20h18" />
                </svg>
                تحميل EasyRepair — مجاناً للتجربة
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-xl border border-emerald-400/20 py-2.5 text-xs font-medium text-emerald-400 hover:text-white hover:border-emerald-400/40 transition-all"
              >
                طلب ترخيص التفعيل عبر فيسبوك
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────────────── */}
      <section className="relative py-16 sm:py-24 border-t border-white/5">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/40 via-[#0a0b1f]/90 to-cyan-950/40 p-8 text-center sm:p-14 shadow-[0_0_60px_rgba(52,211,153,0.10)]">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              ابدأ بإدارة محل الإصلاح باحترافية
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-zinc-300">
              نزّل النسخة التجريبية مجاناً وجرّب كل المميزات، ثم تواصل معنا للتفعيل الكامل بسعر 15,000 دج ترخيص دائم.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v13m0 0-4-4m4 4 4-4M3 20h18" />
                </svg>
                تحميل النسخة التجريبية
              </a>
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                تواصل معنا لطلب الترخيص
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image src={logo} alt="NexoraStudio" width={20} height={20} className="h-5 w-5 object-contain" />
            <span className="text-zinc-400 font-medium">NexoraStudio</span>
            <span>— جميع الحقوق محفوظة © {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">الرئيسية</Link>
            <Link href="/easymart" className="hover:text-white transition-colors">EasyMart POS</Link>
            <Link href="/easyrepair" className="hover:text-white transition-colors font-medium text-emerald-400">EasyRepair</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
            <Link href="/terms" className="hover:text-white transition-colors">الشروط والأحكام</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
