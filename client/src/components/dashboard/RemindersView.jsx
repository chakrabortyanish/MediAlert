import { useState } from "react";
import { BellRing, Plus, Trash2, Mail, Clock3 } from "lucide-react";

export default function RemindersView({
  medications,
  reminders,
  preselectedMedId,
  onAddReminder,
  onDeleteReminder,
}) {
  const activeMeds = medications.filter((m) => m.status === "active");
  const [selectedMedId, setSelectedMedId] = useState(
    preselectedMedId || activeMeds[0]?.id || ""
  );
  const [time, setTime] = useState("09:00");
  const [instruction, setInstruction] = useState("After meal");

  const handleCreate = (e) => {
    e.preventDefault();
    const med = activeMeds.find((m) => m.id === selectedMedId);
    if (!med) return;

    onAddReminder({
      medicationId: med.id,
      medicineName: `${med.name} ${med.dosage}`.trim(),
      time,
      instruction,
      channel: "Email",
    });
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Add Reminder Form */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs h-fit">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <BellRing size={18} />
          </div>
          <h2 className="text-base font-bold text-slate-900">
            Schedule Reminder
          </h2>
        </div>

        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Select Medicine
            </label>
            <select
              value={selectedMedId}
              onChange={(e) => setSelectedMedId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
            >
              {activeMeds.map((med) => (
                <option key={med.id} value={med.id}>
                  {med.name} ({med.dosage})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Reminder Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Note / Meal Timing
            </label>
            <input
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="e.g., After dinner"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-sm font-semibold shadow-sm"
          >
            <Plus size={16} />
            <span>Add Reminder</span>
          </button>
        </form>
      </div>

      {/* Scheduled Reminders List */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
          Active Reminder Schedules ({reminders.length})
        </h2>

        <div className="space-y-3">
          {reminders.map((rem) => (
            <div
              key={rem.id}
              className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50/60"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Clock3 size={18} />
                </div>
                <div className="truncate">
                  <p className="text-sm font-bold text-slate-900 truncate">
                    {rem.medicineName}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {rem.time} • {rem.instruction}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
                  <Mail size={12} /> {rem.channel}
                </span>

                <button
                  type="button"
                  onClick={() => onDeleteReminder(rem.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Delete reminder"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}