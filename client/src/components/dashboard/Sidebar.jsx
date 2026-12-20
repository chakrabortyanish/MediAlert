import {
  LayoutDashboard,
  ScanLine,
  Pill,
  BellRing,
  History,
  UserRound,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "upload", label: "Upload Prescription", icon: ScanLine, badge: "AI" },
  { id: "medications", label: "Medications", icon: Pill },
  { id: "reminders", label: "Reminders", icon: BellRing },
  { id: "history", label: "Medication History", icon: History },
  { id: "profile", label: "Profile", icon: UserRound },
];

export default function Sidebar({
  activeTab,
  setActiveTab,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  const handleSelect = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  const handleCollapseToggle = () => {
    if(!collapsed) return;
    setCollapsed((prev) => !prev);
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed min-h-screen h-screen inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-slate-200/80 transition-all duration-300 ease-in-out lg:static ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${collapsed ? "lg:w-20" : "w-68"}`}
      >
        {/* Brand Header */}
        <div className="h-18 px-3 flex items-center justify-between border-b border-slate-100">
          <button
            type="button"
            className={`flex items-center overflow-hidden text-left ${
              collapsed ? "w-full" : "gap-3"
            }`}
          >
            <div
              onClick={handleCollapseToggle}
              className={`group h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-600/20 transition-all ${
                collapsed ? "w-full cursor-pointer" : "w-10 shrink-0"
              }`}
            >
              <Pill
                className={`text-white -rotate-12 transition-opacity ${
                  collapsed ? "group-hover:hidden" : ""
                }`}
                size={20}
              />
              {collapsed && (
                <ChevronRight
                  className="hidden group-hover:block text-white font-bold"
                  size={20}
                />
              )}
            </div>

            {!collapsed && (
              <div className="truncate flex flex-col leading-none">
                <span className="text-xl font-bold tracking-tight text-slate-900 block leading-none">
                  Pill<span className="text-blue-600">Sync</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 mt-1">
                  <Sparkles size={10} className="text-blue-500" /> AI Health
                </span>
              </div>
            )}
          </button>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

          {/* Desktop Collapse Button */}
          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              className="hidden lg:flex w-[22px] h-[30px] cursor-pointer rounded-lg border border-slate-200 items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-slate-50 transition-colors shrink-0 ml-2"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft size={15} />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto">
          {!collapsed && (
            <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Menu
            </p>
          )}

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                title={collapsed ? item.label : undefined}
                className={`group w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 font-semibold"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                } ${collapsed ? "justify-center" : "justify-between"}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    size={19}
                    className={`shrink-0 ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 group-hover:text-blue-600"
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </div>

                {!collapsed && item.badge && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom User Card & Logout */}
        <div className="p-3 border-t border-slate-100 space-y-2">
          {!collapsed && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                OC
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">
                  Onish Chakraborty
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  Personal Account
                </p>
              </div>
            </div>
          )}

          <a
            href="/"
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <LogOut size={18} className="shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </a>
        </div>
      </aside>
    </>
  );
}
