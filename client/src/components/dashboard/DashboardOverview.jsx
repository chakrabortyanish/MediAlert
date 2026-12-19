import {
  Pill,
  BellRing,
  CheckCircle2,
  ScanLine,
  Clock3,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function DashboardOverview({
  medications,
  reminders,
  onNavigate,
  onToggleReminderStatus,
}) {
  const activeMeds = medications.filter((m) => m.status === "active");
  const takenCount = reminders.filter((r) => r.status === "taken").length;

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Active Medicines
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Pill size={18} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-3">
            {activeMeds.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">Currently scheduled</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Today&apos;s Reminders
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <BellRing size={18} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-3">
            {reminders.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">Email alerts active</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Completed Today
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-3">
            {takenCount} / {reminders.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">Doses logged</p>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-5 text-white shadow-md shadow-blue-600/15 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-blue-100">
              AI Assistant
            </span>
            <Sparkles size={18} className="text-blue-200" />
          </div>
          <div className="mt-3">
            <p className="font-bold text-sm">Have a new prescription?</p>
            <button
              type="button"
              onClick={() => onNavigate("upload")}
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold bg-white text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <ScanLine size={14} />
              <span>Scan Now</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Today&apos;s Dose Schedule
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Mark doses as taken to update your daily log
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("reminders")}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              <span>Manage</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="space-y-3">
            {reminders.map((rem) => {
              const isTaken = rem.status === "taken";
              return (
                <div
                  key={rem.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50/60"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isTaken
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      <Clock3 size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {rem.medicineName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {rem.time} • {rem.instruction}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleReminderStatus(rem.id)}
                    className={`self-start sm:self-center px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      isTaken
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-white text-slate-700 border border-slate-200 hover:border-blue-300 hover:text-blue-600"
                    }`}
                  >
                    {isTaken ? "Taken ✓" : "Mark Taken"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Medicines Quick List */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Active Medicines
            </h2>
            <button
              type="button"
              onClick={() => onNavigate("medications")}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              View all
            </button>
          </div>

          <div className="space-y-3">
            {activeMeds.slice(0, 4).map((med) => (
              <div
                key={med.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-800 truncate">
                    {med.name}
                  </p>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 shrink-0">
                    {med.dosage}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {med.frequency} • {med.timingNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}