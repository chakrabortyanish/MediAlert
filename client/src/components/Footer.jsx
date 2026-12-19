import React from "react";
import {
  Pill,
  HeartPulse,
  Mail,
  ArrowUpRight,
} from "lucide-react";

function Footer() {
  console.log("Rendering Footer component");
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* Brand */}
          <div>

            <a href="#home" className="flex items-center gap-2.5">

              <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center">
                <Pill size={25} />
              </div>

              <span className="text-2xl font-bold">
                Pill<span className="text-blue-400">Sync</span>
              </span>

            </a>

            <p className="text-slate-400 text-sm leading-7 mt-6 max-w-xs">
              Simplifying prescription management and personalized
              medication reminders through smart technology.
            </p>

            <div className="flex gap-3 mt-6">

              <a
                href="mailto:support@pillsync.example"
                aria-label="Email PillSync"
                className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-xl flex items-center justify-center transition"
              >
                <Mail size={19} />
              </a>

            </div>

          </div>

          {/* Product */}
          <div>

            <h3 className="font-bold text-lg">
              Product
            </h3>

            <ul className="space-y-4 mt-6 text-sm text-slate-400">

              <li>
                <a href="#features" className="hover:text-white transition">
                  Features
                </a>
              </li>

              <li>
                <a href="#how-it-works" className="hover:text-white transition">
                  How It Works
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-white transition">
                  About PillSync
                </a>
              </li>

            </ul>

          </div>

          {/* Account */}
          <div>

            <h3 className="font-bold text-lg">
              Account
            </h3>

            <ul className="space-y-4 mt-6 text-sm text-slate-400">

              <li>
                <a href="/login" className="hover:text-white transition">
                  Login
                </a>
              </li>

              <li>
                <a href="/register" className="hover:text-white transition">
                  Create Account
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="font-bold text-lg">
              Stay Connected
            </h3>

            <p className="text-sm text-slate-400 leading-7 mt-6">
              Have questions or feedback? We'd love to hear from you.
            </p>

            <a
              href="mailto:support@pillsync.example"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-semibold mt-4"
            >
              Contact Us
              <ArrowUpRight size={16} />
            </a>

          </div>

        </div>

        <div className="border-t border-slate-800 pt-7 flex flex-col sm:flex-row justify-between items-center gap-5">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} PillSync. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <HeartPulse size={16} className="text-blue-400" />
            Smart medication management
          </div>

        </div>

        <p className="text-xs text-slate-600 text-center mt-7 leading-6">
          PillSync is a medication organization and reminder tool. It does not
          provide medical advice, diagnose conditions or recommend medication
          changes. Always follow your healthcare professional's instructions.
        </p>

      </div>

    </footer>
  );
}

export default React.memo(Footer);
