import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Clock3,
  FileImage,
  FileText,
  HeartPulse,
  History,
  Mail,
  Pill,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Upload,
  UserRound,
  BellRing,
  ChevronRight,
  Check,
  CircleCheck,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { useState } from "react";
import AuthModal from "../components/AuthModal";

const FEATURES = [
  {
    icon: ScanLine,
    title: "AI Prescription Scanning",
    description:
      "Upload your prescription and let AI help recognize medicine names and prescription details.",
    badge: "bg-blue-50 text-blue-600 ring-1 ring-blue-100",
  },
  {
    icon: BrainCircuit,
    title: "Smart Medicine Recognition",
    description:
      "Extract medicine names, dosage, frequency, and duration into an organized format for review.",
    badge: "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100",
  },
  {
    icon: BellRing,
    title: "Personalized Reminders",
    description:
      "Create medication schedules and receive helpful email reminders at your selected times.",
    badge: "bg-amber-50 text-amber-600 ring-1 ring-amber-100",
  },
  {
    icon: History,
    title: "Medication History",
    description:
      "Keep your prescriptions and medication records organized in one convenient place.",
    badge: "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100",
  },
  {
    icon: CalendarClock,
    title: "Schedule Management",
    description:
      "Manage medication dates, timings, and active schedules from your personal dashboard.",
    badge: "bg-rose-50 text-rose-600 ring-1 ring-rose-100",
  },
  {
    icon: ShieldCheck,
    title: "Private Account",
    description:
      "Access your personal medication records through an individual protected account.",
    badge: "bg-cyan-50 text-cyan-600 ring-1 ring-cyan-100",
  },
];

const STEPS = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Prescription",
    description:
      "Upload your prescription image or PDF securely through your account.",
  },
  {
    number: "02",
    icon: ScanLine,
    title: "AI Scans Details",
    description:
      "AI helps identify medicine names, dosage, frequency, and duration.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Review & Save",
    description:
      "Check the extracted information, correct any mistakes, and confirm your medicines.",
  },
  {
    number: "04",
    icon: BellRing,
    title: "Get Reminders",
    description:
      "Set your schedule and receive email reminders according to your preferences.",
  },
];

const SAMPLE_SCHEDULE = [
  {
    time: "09:00 AM",
    name: "Medicine A",
    detail: "Example schedule",
    status: "Scheduled",
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    time: "02:00 PM",
    name: "Medicine B",
    detail: "Example schedule",
    status: "Scheduled",
    iconStyle: "bg-indigo-50 text-indigo-600",
  },
  {
    time: "09:00 PM",
    name: "Medicine C",
    detail: "Example schedule",
    status: "Scheduled",
    iconStyle: "bg-amber-50 text-amber-600",
  },
];

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [authMode, setAuthMode] = useState("");

  // const [mobileMenu, setMobileMenu] = useState(false);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setIsModalOpen(true);
    // setMobileMenu(false);
  };
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/60 text-slate-800">
      <Navbar openAuth={openAuth} />

      {/* AUTH MODAL */}
      {isModalOpen && (
        <AuthModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialMode={authMode}
        />
      )}

      <main className="flex-1 space-y-6 sm:space-y-10 pb-10 sm:pb-16">
        {/* ================= HERO SECTION ================= */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-br from-blue-50/90 via-white to-cyan-50/80 border-b border-slate-200/70"
        >
          {/* Ambient background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-20 w-80 sm:w-96 h-80 sm:h-96 bg-blue-200/30 rounded-full blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 w-72 sm:w-80 h-72 sm:h-80 bg-cyan-200/30 rounded-full blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-5">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Content */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-white/90 border border-blue-100 rounded-full px-4 py-2 mb-6 shadow-xs">
                  <Sparkles size={15} className="text-blue-600 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-blue-700">
                    Smarter Medication Management
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-slate-900">
                  Your Health,
                  <span className="block text-blue-600 mt-1">
                    Your Medicines,
                  </span>
                  <span className="block mt-1">One Smart Place.</span>
                </h1>

                <p className="mt-3 text-base sm:text-[16px] leading-4 sm:leading-7 text-slate-500 max-w-xl mx-auto lg:mx-0">
                  Simplify your medication routine with AI-powered prescription
                  scanning, organized medicine management, and personalized
                  reminders. Everything you need, all in one place.
                </p>

                {/* CTA Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 sm:gap-4">
                  <button
                    onClick={() => openAuth("register")}
                    className="group inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white px-7 py-3.5 sm:py-4 rounded-xl font-semibold shadow-lg shadow-blue-600/20 transition-all"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-0.5 transition-transform"
                    />
                  </button>

                  <a
                    href="#how-it-works"
                    className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-slate-700 px-7 py-3.5 sm:py-4 rounded-xl font-semibold transition-all"
                  >
                    <span>See How It Works</span>
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                {/* Trust Indicators */}
                <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3">
                  {[
                    "Easy to use",
                    "Smart scanning",
                    "Personalized schedules",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-emerald-500 shrink-0"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Dashboard Preview */}
              <div className="relative pt-4 pb-6 sm:px-4">
                {/* Top Floating Badge */}
                <div className="hidden sm:flex absolute -top-1 left-0 z-10 bg-white rounded-2xl p-3.5 shadow-lg border border-slate-100 items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <CircleCheck className="text-emerald-600" size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Prescription Ready
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Review extracted details
                    </p>
                  </div>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-200/80 p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <p className="text-xs sm:text-sm text-slate-500">
                        Welcome back!
                      </p>
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                        Your Health Dashboard
                      </h2>
                    </div>

                    <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                      <HeartPulse className="text-blue-600" size={22} />
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                    <div className="bg-blue-50/80 border border-blue-100/70 rounded-2xl p-4">
                      <div className="flex items-center justify-between">
                        <Pill className="text-blue-600" size={20} />
                        <span className="text-[11px] text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded-full font-semibold">
                          Active
                        </span>
                      </div>
                      <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3">
                        04
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Medications
                      </p>
                    </div>

                    <div className="bg-emerald-50/80 border border-emerald-100/70 rounded-2xl p-4">
                      <div className="flex items-center justify-between">
                        <BellRing className="text-emerald-600" size={20} />
                        <span className="text-[11px] text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full font-semibold">
                          Today
                        </span>
                      </div>
                      <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3">
                        03
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Reminders
                      </p>
                    </div>
                  </div>

                  {/* Upcoming Reminders */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-bold text-slate-800">
                        Upcoming Reminders
                      </h3>
                      <span className="text-xs text-blue-600 font-semibold">
                        Sample preview
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {SAMPLE_SCHEDULE.map((item) => (
                        <div
                          key={item.time}
                          className="flex items-center justify-between gap-3 p-3 bg-slate-50 hover:bg-slate-100/70 rounded-xl border border-slate-100 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.iconStyle}`}
                            >
                              <Pill size={18} />
                            </div>
                            <div className="truncate">
                              <p className="font-semibold text-sm text-slate-800 truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-slate-500 truncate">
                                {item.detail}
                              </p>
                            </div>
                          </div>

                          <span className="text-xs font-semibold text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200/70 shrink-0">
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 bg-blue-50/90 border border-blue-100 px-3.5 py-2.5 rounded-xl">
                    <ShieldCheck size={18} className="text-blue-600 shrink-0" />
                    <p className="text-xs text-blue-800 font-medium">
                      Private medication dashboard for your personal records
                    </p>
                  </div>
                </div>

                {/* Bottom Floating Badge */}
                <div className="hidden sm:flex absolute bottom-0 right-0 bg-white shadow-lg rounded-2xl p-3.5 border border-slate-100 items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                    <Clock3 className="text-amber-600" size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Stay Organized
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Manage daily timings
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURES SECTION ================= */}
        <section
          id="features"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8"
        >
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs px-5 py-14 sm:px-10 sm:py-16 lg:px-12">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-block text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Our Features
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-4 tracking-tight">
                Everything You Need to Manage Your Medications
              </h2>
              <p className="text-slate-500 mt-4 text-sm sm:text-base leading-7">
                A simpler way to organize prescriptions, review medicine
                details, and keep track of your daily routine.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group bg-slate-50/50 hover:bg-white border border-slate-200/80 hover:border-blue-200 rounded-2xl p-6 sm:p-7 hover:shadow-lg hover:shadow-blue-950/5 transition-all duration-200 flex flex-col"
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${feature.badge}`}
                    >
                      <Icon size={22} />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-5">
                      {feature.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-6 mt-2.5 flex-1">
                      {feature.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-200/60 flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:gap-2.5 transition-all">
                      <span>Explore</span>
                      <ArrowRight size={15} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS SECTION ================= */}
        <section
          id="how-it-works"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs px-5 py-14 sm:px-10 sm:py-16 lg:px-12">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-block text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Simple Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-4 tracking-tight">
                How PillSync Works
              </h2>
              <p className="text-slate-500 mt-4 text-sm sm:text-base leading-7">
                Get started in four straightforward steps and keep your
                medication details structured.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative">
                    <div className="bg-slate-50/70 hover:bg-blue-50/30 rounded-2xl p-6 border border-slate-200/80 hover:border-blue-200 h-full transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-center shadow-2xs">
                          <Icon className="text-blue-600" size={22} />
                        </div>
                        <span className="text-2xl font-extrabold text-blue-200">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-6">
                        {step.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-6 mt-2.5">
                        {step.description}
                      </p>
                    </div>

                    {index !== STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -right-4.5 z-10 bg-white border border-slate-200 shadow-xs w-8 h-8 rounded-full items-center justify-center"
                      >
                        <ChevronRight size={16} className="text-blue-600" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= AI SCANNING SECTION ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs px-5 py-14 sm:px-10 sm:py-16 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Visual Preview */}
              <div className="relative pb-4 sm:pr-4">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50/80 border border-blue-100/70 rounded-3xl p-5 sm:p-8">
                  <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-md border border-slate-100">
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <p className="text-xs text-slate-500">
                          Prescription Assistant
                        </p>
                        <h3 className="font-bold text-slate-900 text-base sm:text-lg mt-0.5">
                          Scan Prescription
                        </h3>
                      </div>

                      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                        <ScanLine className="text-blue-600" size={20} />
                      </div>
                    </div>

                    <div className="border-2 border-dashed border-blue-200 bg-blue-50/40 rounded-2xl p-6 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-white shadow-xs border border-slate-100 flex items-center justify-center mx-auto">
                        <FileImage className="text-blue-600" size={26} />
                      </div>

                      <h4 className="font-bold text-slate-800 text-sm sm:text-base mt-4">
                        Prescription Uploaded
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        sample-prescription.pdf
                      </p>

                      <div className="mt-4 flex justify-center">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-xs font-semibold px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
                          <CheckCircle2 size={14} />
                          Sample scan complete
                        </span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-bold text-slate-800">
                          Extracted Details
                        </h4>
                        <span className="text-xs text-blue-600 font-semibold">
                          Demo preview
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {[
                          ["Medicine Name", "Medicine A"],
                          ["Dosage", "Needs verification"],
                          ["Frequency", "Needs verification"],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-100"
                          >
                            <span className="text-xs sm:text-sm text-slate-500">
                              {label}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-slate-800">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating AI Card */}
                <div className="hidden sm:flex absolute bottom-0 right-0 bg-white shadow-lg rounded-2xl p-3.5 border border-slate-100 items-center gap-3">
                  <div className="bg-indigo-50 p-2.5 rounded-xl">
                    <BrainCircuit className="text-indigo-600" size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-slate-800">
                      AI Assistance
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Review before saving
                    </p>
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div>
                <span className="inline-block text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  AI-Powered Recognition
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mt-4 tracking-tight">
                  Turn Prescription Images Into Organized Records
                </h2>

                <p className="text-slate-600 text-sm sm:text-base leading-7 mt-4">
                  Upload your prescription image or PDF and let AI assist with
                  extracting medicine names and dosage details so you can review
                  and confirm them easily.
                </p>

                <div className="mt-6 space-y-3.5">
                  {[
                    "Upload prescription images or PDFs",
                    "Extract medicine names and dosage information",
                    "Review and correct extracted details",
                    "Save verified medicines to your account",
                  ].map((item) => (
                    <div key={item} className="flex gap-3 items-center">
                      <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-200/70 flex items-center justify-center shrink-0">
                        <Check size={14} className="text-emerald-600" />
                      </div>
                      <p className="text-sm sm:text-base text-slate-700 font-medium">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href="/register"
                  className="inline-flex items-center gap-2 mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-md shadow-blue-600/20 transition-all"
                >
                  <span>Try PillSync</span>
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= REMINDERS SECTION ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50/75 rounded-3xl border border-blue-100 px-5 py-14 sm:px-10 sm:py-16 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <span className="inline-block text-blue-700 bg-white px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-2xs">
                  Personalized Reminders
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mt-4 tracking-tight">
                  Make Your Medication Schedule Easier to Manage
                </h2>

                <p className="text-slate-600 text-sm sm:text-base leading-7 mt-4">
                  Keep medicine timings organized in one place and configure
                  email reminders based on your confirmed schedule.
                </p>

                <div className="mt-7 space-y-5">
                  {[
                    {
                      icon: Clock3,
                      title: "Flexible Scheduling",
                      desc: "Organize medicine timings according to your prescribed routine.",
                    },
                    {
                      icon: Mail,
                      title: "Email Notifications",
                      desc: "Receive scheduled email reminders for your medicines.",
                    },
                    {
                      icon: CalendarClock,
                      title: "Schedule Overview",
                      desc: "View upcoming reminders and manage active medication timelines.",
                    },
                  ].map((point) => {
                    const PointIcon = point.icon;
                    return (
                      <div key={point.title} className="flex gap-4 items-start">
                        <div className="w-11 h-11 rounded-xl bg-white border border-blue-100 flex items-center justify-center shrink-0 shadow-2xs">
                          <PointIcon className="text-blue-600" size={20} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                            {point.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-6">
                            {point.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Schedule Card Preview */}
              <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-lg border border-blue-100/80">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">Medication Planner</p>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                      Today&apos;s Schedule
                    </h3>
                  </div>

                  <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                    <CalendarClock className="text-blue-600" size={22} />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {SAMPLE_SCHEDULE.map((item) => (
                    <div
                      key={item.time}
                      className="flex items-center justify-between gap-3 p-3.5 sm:p-4 border border-slate-100 bg-slate-50/50 rounded-2xl"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.iconStyle}`}
                        >
                          <Pill size={20} />
                        </div>

                        <div className="truncate">
                          <p className="font-bold text-sm text-slate-800 truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">
                            {item.detail}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-800">
                          {item.time}
                        </p>
                        <span className="text-[11px] text-blue-600 font-semibold">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3">
                  <BellRing className="text-emerald-600 shrink-0" size={19} />
                  <p className="text-xs sm:text-sm text-emerald-800 font-medium">
                    Email reminder scheduling preview
                  </p>
                </div>

                <p className="text-[11px] text-slate-400 text-center mt-4">
                  Illustrative schedule – not live medication data
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs px-5 py-14 sm:px-10 sm:py-16 lg:px-12">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                About PillSync
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-4 tracking-tight">
                Bringing Your Medication Information Together
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-7 mt-4">
                PillSync helps make prescription organization and medication
                scheduling clearer through AI-assisted recognition and
                personalized digital reminders.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  icon: HeartPulse,
                  title: "Simplicity",
                  desc: "Keep your medicine information organized and easy to access.",
                  cardStyle: "bg-blue-50/70 border-blue-100",
                  iconStyle: "text-blue-600 bg-white",
                },
                {
                  icon: BrainCircuit,
                  title: "Smart Technology",
                  desc: "Use AI-assisted prescription recognition to simplify data entry.",
                  cardStyle: "bg-cyan-50/70 border-cyan-100",
                  iconStyle: "text-cyan-600 bg-white",
                },
                {
                  icon: UserRound,
                  title: "Personal Control",
                  desc: "Manage your own medication records and reminder preferences.",
                  cardStyle: "bg-emerald-50/70 border-emerald-100",
                  iconStyle: "text-emerald-600 bg-white",
                },
              ].map((pillar) => {
                const PillarIcon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className={`rounded-2xl border p-7 sm:p-8 text-center ${pillar.cardStyle}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto shadow-2xs ${pillar.iconStyle}`}
                    >
                      <PillarIcon size={24} />
                    </div>
                    <h3 className="font-bold text-lg text-slate-900 mt-5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-6 mt-2.5">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= CTA SECTION ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 rounded-3xl px-6 py-14 sm:px-14 sm:py-16 text-center shadow-lg shadow-blue-900/10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl"
            />

            <div className="relative max-w-2xl mx-auto">
              <div className="w-14 h-14 bg-white/15 border border-white/20 rounded-2xl flex items-center justify-center mx-auto">
                <Pill className="text-white" size={28} />
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-6 tracking-tight">
                Take Control of Your Medication Routine
              </h2>

              <p className="text-blue-100 text-sm sm:text-base leading-7 mt-4">
                Start organizing your prescriptions, managing your medications,
                and setting personalized reminders with PillSync.
              </p>

              <button
                onClick={() => openAuth("register")}
                className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 active:scale-[0.99] px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base mt-8 transition-all shadow-md"
              >
                <span>Create Your Free Account</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
