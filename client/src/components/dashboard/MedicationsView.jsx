import { useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  BellRing,
  Archive,
  RotateCcw,
  Pill,
} from "lucide-react";

export default function MedicationsView({
  medications,
  mode = "active", // "active" | "history"
  onOpenAdd,
  onOpenEdit,
  onSetReminder,
  onToggleArchive,
}) {
  const [search, setSearch] = useState("");

  const filtered = medications.filter((med) => {
    const matchesStatus =
      mode === "history" ? med.status === "completed" : med.status === "active";
    const matchesQuery =
      med.name.toLowerCase().includes(search.toLowerCase()) ||
      med.dosage.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search medicine name or dosage..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
          />
        </div>

        {mode === "active" && (
          <button
            type="button"
            onClick={onOpenAdd}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm shadow-blue-600/20"
          >
            <Plus size={16} />
            <span>Add Medication</span>
          </button>
        )}
      </div>

      {/* Medicine Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
          <Pill size={30} className="text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-700 mt-3">
            No {mode === "history" ? "archived" : "active"} medications found
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {mode === "history"
              ? "Completed medicines will appear here."
              : "Scan a prescription or add a medicine manually."}
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((med) => (
            <div
              key={med.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between gap-4 hover:border-blue-200 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Pill size={20} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {med.name}
                      </h3>
                      <p className="text-xs font-semibold text-blue-600">
                        {med.dosage} • {med.frequency}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {med.source}
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <p>
                    <span className="text-slate-400">Instructions:</span>{" "}
                    {med.timingNote || "As directed"}
                  </p>
                  <p>
                    <span className="text-slate-400">Duration:</span>{" "}
                    {med.duration || "Ongoing"}
                  </p>
                  <p>
                    <span className="text-slate-400">Reminders:</span>{" "}
                    {med.reminderTimes?.length
                      ? med.reminderTimes.join(", ")
                      : "Not scheduled"}
                  </p>
                </div>
              </div>

              {/* Card Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                {mode === "active" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenEdit(med)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Pencil size={13} />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSetReminder(med)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <BellRing size={13} />
                      <span>Set Reminder</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleArchive(med.id)}
                      className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-emerald-700 hover:bg-emerald-50"
                      title="Move to History"
                    >
                      <Archive size={14} />
                      <span>Complete</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onToggleArchive(med.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    <RotateCcw size={13} />
                    <span>Restore to Active</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}