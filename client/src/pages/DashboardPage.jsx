import { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import DashboardOverview from "../components/dashboard/DashboardOverview";
import UploadPrescription from "../components/dashboard/UploadPrescription";
import MedicationsView from "../components/dashboard/MedicationsView";
import MedicationModal from "../components/dashboard/MedicationModal";
import RemindersView from "../components/dashboard/RemindersView";
import ProfileView from "../components/dashboard/ProfileView";
export const INITIAL_MEDICATIONS = [
  {
    id: "med-1",
    name: "Amoxicillin",
    dosage: "500 mg",
    frequency: "3x daily",
    timingNote: "After meals",
    duration: "7 days",
    status: "active",
    source: "AI Scan",
    reminderTimes: ["08:30", "14:30", "20:30"],
  },
  {
    id: "med-2",
    name: "Lisinopril",
    dosage: "10 mg",
    frequency: "1x daily",
    timingNote: "Morning before breakfast",
    duration: "Ongoing",
    status: "active",
    source: "AI Scan",
    reminderTimes: ["08:00"],
  },
  {
    id: "med-3",
    name: "Metformin",
    dosage: "500 mg",
    frequency: "2x daily",
    timingNote: "With breakfast & dinner",
    duration: "Ongoing",
    status: "active",
    source: "Manual",
    reminderTimes: ["09:00", "21:00"],
  },
  {
    id: "med-4",
    name: "Azithromycin",
    dosage: "250 mg",
    frequency: "1x daily",
    timingNote: "After lunch",
    duration: "5 days",
    status: "completed",
    source: "AI Scan",
    reminderTimes: [],
  },
];

export const INITIAL_REMINDERS = [
  {
    id: "rem-1",
    medicationId: "med-2",
    medicineName: "Lisinopril 10 mg",
    time: "08:00 AM",
    instruction: "Morning before breakfast",
    channel: "Email",
    status: "taken",
  },
  {
    id: "rem-2",
    medicationId: "med-1",
    medicineName: "Amoxicillin 500 mg",
    time: "02:30 PM",
    instruction: "After lunch",
    channel: "Email",
    status: "upcoming",
  },
  {
    id: "rem-3",
    medicationId: "med-1",
    medicineName: "Amoxicillin 500 mg",
    time: "08:30 PM",
    instruction: "After dinner",
    channel: "Email",
    status: "upcoming",
  },
  {
    id: "rem-4",
    medicationId: "med-3",
    medicineName: "Metformin 500 mg",
    time: "09:00 PM",
    instruction: "With dinner",
    channel: "Email",
    status: "upcoming",
  },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [medications, setMedications] = useState(INITIAL_MEDICATIONS);
  const [reminders, setReminders] = useState(INITIAL_REMINDERS);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState(null);
  const [reminderTargetMedId, setReminderTargetMedId] = useState("");

  // Save AI-scanned items into Medications + create suggested reminders
  const handleSaveExtracted = (items) => {
    const newMeds = items.map((item, i) => ({
      id: `med-${Date.now()}-${i}`,
      name: item.name,
      dosage: item.dosage,
      frequency: item.frequency,
      timingNote: item.timingNote,
      duration: item.duration,
      status: "active",
      source: "AI Scan",
      reminderTimes: item.suggestedTime ? [item.suggestedTime] : [],
    }));

    const newRems = newMeds
      .filter((m) => m.reminderTimes.length > 0)
      .map((m, i) => ({
        id: `rem-${Date.now()}-${i}`,
        medicationId: m.id,
        medicineName: `${m.name} ${m.dosage}`.trim(),
        time: m.reminderTimes[0],
        instruction: m.timingNote || "As prescribed",
        channel: "Email",
        status: "upcoming",
      }));

    setMedications((prev) => [...newMeds, ...prev]);
    setReminders((prev) => [...newRems, ...prev]);
    setActiveTab("medications");
  };

  // Add or Edit Medication manually
  const handleSaveMedication = (form, existingId) => {
    if (existingId) {
      setMedications((prev) =>
        prev.map((m) =>
          m.id === existingId
            ? {
                ...m,
                name: form.name,
                dosage: form.dosage,
                frequency: form.frequency,
                timingNote: form.timingNote,
                duration: form.duration,
                reminderTimes: form.reminderTime ? [form.reminderTime] : [],
              }
            : m
        )
      );
    } else {
      const created = {
        id: `med-${Date.now()}`,
        name: form.name,
        dosage: form.dosage,
        frequency: form.frequency,
        timingNote: form.timingNote,
        duration: form.duration,
        status: "active",
        source: "Manual",
        reminderTimes: form.reminderTime ? [form.reminderTime] : [],
      };
      setMedications((prev) => [created, ...prev]);
    }
  };

  const handleToggleArchive = (medId) => {
    setMedications((prev) =>
      prev.map((m) =>
        m.id === medId
          ? { ...m, status: m.status === "active" ? "completed" : "active" }
          : m
      )
    );
  };

  const handleToggleReminderStatus = (remId) => {
    setReminders((prev) =>
      prev.map((r) =>
        r.id === remId
          ? { ...r, status: r.status === "taken" ? "upcoming" : "taken" }
          : r
      )
    );
  };

  const handleAddReminder = (newRem) => {
    setReminders((prev) => [
      ...prev,
      { id: `rem-${Date.now()}`, status: "upcoming", ...newRem },
    ]);
  };

  const handleDeleteReminder = (remId) => {
    setReminders((prev) => prev.filter((r) => r.id !== remId));
  };

  return (
    <>
    <div className="h-screen flex bg-slate-50/80 text-slate-800">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          activeTab={activeTab}
          setMobileOpen={setMobileOpen}
          onQuickScan={() => setActiveTab("upload")}
          onQuickAdd={() => {
            setEditingMed(null);
            setModalOpen(true);
          }}
          upcomingCount={
            reminders.filter((r) => r.status === "upcoming").length
          }
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {activeTab === "dashboard" && (
            <DashboardOverview
              medications={medications}
              reminders={reminders}
              onNavigate={setActiveTab}
              onToggleReminderStatus={handleToggleReminderStatus}
            />
          )}

          {activeTab === "upload" && (
            <UploadPrescription onSaveExtracted={handleSaveExtracted} />
          )}

          {activeTab === "medications" && (
            <MedicationsView
              medications={medications}
              mode="active"
              onOpenAdd={() => {
                setEditingMed(null);
                setModalOpen(true);
              }}
              onOpenEdit={(med) => {
                setEditingMed(med);
                setModalOpen(true);
              }}
              onSetReminder={(med) => {
                setReminderTargetMedId(med.id);
                setActiveTab("reminders");
              }}
              onToggleArchive={handleToggleArchive}
            />
          )}

          {activeTab === "history" && (
            <MedicationsView
              medications={medications}
              mode="history"
              onToggleArchive={handleToggleArchive}
            />
          )}

          {activeTab === "reminders" && (
            <RemindersView
              medications={medications}
              reminders={reminders}
              preselectedMedId={reminderTargetMedId}
              onAddReminder={handleAddReminder}
              onDeleteReminder={handleDeleteReminder}
            />
          )}

          {activeTab === "profile" && <ProfileView />}
        </main>
      </div>

      <MedicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveMedication}
        editingMed={editingMed}
      />
    </div>

    </>
  );
}