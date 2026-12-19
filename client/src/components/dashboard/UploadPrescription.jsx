import { useState } from "react";
import {
  Upload,
  ScanLine,
  CheckCircle2,
  Trash2,
  Plus,
  Sparkles,
  FileText,
} from "lucide-react";

const SAMPLE_EXTRACTED = [
  {
    name: "Pantoprazole",
    dosage: "40 mg",
    frequency: "1x daily",
    timingNote: "30 mins before breakfast",
    duration: "14 days",
    suggestedTime: "07:30",
  },
  {
    name: "Paracetamol",
    dosage: "650 mg",
    frequency: "2x daily",
    timingNote: "After meals if fever",
    duration: "5 days",
    suggestedTime: "09:00",
  },
];

export default function UploadPrescription({ onSaveExtracted }) {
  const [fileName, setFileName] = useState("");
  const [scanning, setScanning] = useState(false);
  const [extractedItems, setExtractedItems] = useState([]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setScanning(true);

    // Simulated AI extraction delay (replace with your backend API call)
    setTimeout(() => {
      setExtractedItems(SAMPLE_EXTRACTED);
      setScanning(false);
    }, 900);
  };

  const handleDemoScan = () => {
    setFileName("prescription-sample.pdf");
    setScanning(true);
    setTimeout(() => {
      setExtractedItems(SAMPLE_EXTRACTED);
      setScanning(false);
    }, 700);
  };

  const updateField = (index, field, value) => {
    setExtractedItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const removeItem = (index) => {
    setExtractedItems((prev) => prev.filter((_, i) => i !== index));
  };

  const addBlankRow = () => {
    setExtractedItems((prev) => [
      ...prev,
      {
        name: "",
        dosage: "",
        frequency: "1x daily",
        timingNote: "After meals",
        duration: "7 days",
        suggestedTime: "09:00",
      },
    ]);
  };

  const handleSaveAll = () => {
    const valid = extractedItems.filter((item) => item.name.trim() !== "");
    if (!valid.length) return;
    onSaveExtracted(valid);
  };

  return (
    <div className="space-y-6">
      {/* Upload Dropzone Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Upload size={26} />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-4">
            Upload Prescription Image or PDF
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
            AI extracts medicine names, dosage, and instructions so you can
            verify them before saving.
          </p>

          <div className="mt-6 border-2 border-dashed border-blue-200 bg-blue-50/40 rounded-2xl p-6">
            <label className="cursor-pointer inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors">
              <FileText size={16} />
              <span>Choose File</span>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            <button
              type="button"
              onClick={handleDemoScan}
              className="ml-3 inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-blue-300 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            >
              <Sparkles size={15} className="text-blue-600" />
              <span>Try Sample Scan</span>
            </button>

            {fileName && (
              <p className="text-xs text-slate-600 font-medium mt-4">
                Selected: <span className="font-bold">{fileName}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Loading State */}
      {scanning && (
        <div className="bg-white rounded-2xl border border-blue-100 p-8 text-center">
          <ScanLine
            size={28}
            className="text-blue-600 mx-auto animate-pulse"
          />
          <p className="text-sm font-bold text-slate-800 mt-3">
            Scanning prescription with AI...
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Identifying medicine names, dosages, and schedules
          </p>
        </div>
      )}

      {/* Review Extracted Medicines */}
      {!scanning && extractedItems.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                <CheckCircle2 size={14} /> AI Extraction Complete
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-2">
                Review & Edit Extracted Medicines
              </h3>
            </div>

            <button
              type="button"
              onClick={addBlankRow}
              className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3.5 py-2 rounded-xl"
            >
              <Plus size={15} />
              <span>Add Row</span>
            </button>
          </div>

          <div className="space-y-4">
            {extractedItems.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/60 grid sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
              >
                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Medicine Name
                  </label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateField(idx, "name", e.target.value)}
                    placeholder="e.g., Amoxicillin"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Dosage
                  </label>
                  <input
                    type="text"
                    value={item.dosage}
                    onChange={(e) => updateField(idx, "dosage", e.target.value)}
                    placeholder="500 mg"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Frequency
                  </label>
                  <input
                    type="text"
                    value={item.frequency}
                    onChange={(e) =>
                      updateField(idx, "frequency", e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Suggested Time
                  </label>
                  <input
                    type="time"
                    value={item.suggestedTime}
                    onChange={(e) =>
                      updateField(idx, "suggestedTime", e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                    title="Remove row"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleSaveAll}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md shadow-blue-600/20"
            >
              <CheckCircle2 size={17} />
              <span>Confirm & Save to Medications</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}