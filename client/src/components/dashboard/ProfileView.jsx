import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ProfileView() {
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    fullName: "Onish Chakraborty",
    email: "onish@example.com",
    timezone: "Asia/Kolkata (IST)",
    emailAlerts: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-2xl bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs">
      <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
        <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white font-bold text-lg flex items-center justify-center">
          OC
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {profile.fullName}
          </h2>
          <p className="text-xs text-slate-500">{profile.email}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="mt-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Full Name
          </label>
          <input
            type="text"
            value={profile.fullName}
            onChange={(e) =>
              setProfile({ ...profile, fullName: e.target.value })
            }
            className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Reminder Email
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Timezone
            </label>
            <input
              type="text"
              value={profile.timezone}
              onChange={(e) =>
                setProfile({ ...profile, timezone: e.target.value })
              }
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <label className="flex items-center gap-3 pt-2 cursor-pointer">
          <input
            type="checkbox"
            checked={profile.emailAlerts}
            onChange={(e) =>
              setProfile({ ...profile, emailAlerts: e.target.checked })
            }
            className="w-4 h-4 rounded text-blue-600"
          />
          <span className="text-sm text-slate-700 font-medium">
            Enable scheduled email notifications for doses
          </span>
        </label>

        <div className="pt-4 flex items-center gap-4">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm"
          >
            Save Changes
          </button>

          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <CheckCircle2 size={15} /> Preferences saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}