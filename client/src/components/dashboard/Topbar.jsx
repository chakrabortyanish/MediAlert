import { Menu, ScanLine, Plus, Bell } from "lucide-react";

const PAGE_TITLES = {
  dashboard: {
    title: "Dashboard Overview",
    subtitle: "Track your active medications and daily reminders",
  },
  upload: {
    title: "Upload Prescription",
    subtitle: "Scan a prescription image or PDF with AI extraction",
  },
  medications: {
    title: "Medications",
    subtitle: "View, add, edit, and manage your medicine cabinet",
  },
  reminders: {
    title: "Personalized Reminders",
    subtitle: "Configure dosage times and email alerts",
  },
  history: {
    title: "Medication History",
    subtitle: "Review completed and archived prescriptions",
  },
  profile: {
    title: "Account & Preferences",
    subtitle: "Manage personal details and notification settings",
  },
};

export default function Topbar({
  activeTab,
  setMobileOpen,
  onQuickScan,
  onQuickAdd,
  upcomingCount,
}) {
  const current = PAGE_TITLES[activeTab] || PAGE_TITLES.dashboard;

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
      {/* Left: Hamburger + Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div className="truncate">
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
            {current.title}
          </h1>
          <p className="hidden sm:block text-xs text-slate-500 truncate">
            {current.subtitle}
          </p>
        </div>
      </div>

      {/* Right: Quick Actions */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={onQuickScan}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold transition-colors"
        >
          <ScanLine size={16} />
          <span className="hidden sm:inline">Scan Rx</span>
        </button>

        <button
          type="button"
          onClick={onQuickAdd}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all"
        >
          <Plus size={16} />
          <span className="hidden md:inline">Add Medicine</span>
        </button>

        <div className="relative p-2 rounded-xl border border-slate-200/80 text-slate-600 bg-white">
          <Bell size={18} />
          {upcomingCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center">
              {upcomingCount}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
