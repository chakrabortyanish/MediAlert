
import { useState } from "react";

import {
  X,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Pill,
  ArrowRight
} from "lucide-react";

function AuthModal({ isOpen, onClose, initialMode}) {

  const [mode, setMode] = useState(initialMode);

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "login") {
      console.log("Login Data:", formData);
    } else {
      console.log("Registration Data:", formData);
    }

    alert(
      mode === "login"
        ? "Login UI submitted successfully!"
        : "Registration UI submitted successfully!"
    );
  };

  const switchMode = (newMode) => {
    setMode(newMode);

    setFormData({
      name: "",
      email: "",
      password: ""
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >

      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-10 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
        >
          <X size={21} />
        </button>

        {/* Header */}
        <div className="px-7 pt-9 pb-5 text-center">

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50">
            <Pill size={30} className="text-teal-600" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800">
            {mode === "login"
              ? "Welcome Back!"
              : "Create Your Account"}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {mode === "login"
              ? "Login to manage your medications."
              : "Join PillSync and manage your medications easily."}
          </p>

        </div>

        {/* Login / Register Tabs */}
        <div className="mx-7 mb-6 flex rounded-xl bg-slate-100 p-1">

          <button
            onClick={() => switchMode("login")}
            className={`w-1/2 rounded-lg py-2.5 text-sm font-semibold transition ${
              mode === "login"
                ? "bg-white text-teal-700 shadow-sm"
                : "text-slate-500"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => switchMode("register")}
            className={`w-1/2 rounded-lg py-2.5 text-sm font-semibold transition ${
              mode === "register"
                ? "bg-white text-teal-700 shadow-sm"
                : "text-slate-500"
            }`}
          >
            Register
          </button>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 px-7 pb-8"
        >

          {/* Name Field */}
          {mode === "register" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>

            <div className="relative">
              <Lock
                size={19}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-12 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPassword
                  ? <EyeOff size={19} />
                  : <Eye size={19} />}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          {mode === "login" && (
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm font-medium text-teal-600 hover:text-teal-700"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3.5 font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-700 active:scale-[0.98]"
          >
            {mode === "login" ? "Login to Account" : "Create Account"}

            <ArrowRight size={18} />
          </button>

          {/* Footer */}
          <p className="pt-2 text-center text-sm text-slate-500">
            {mode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() =>
                switchMode(
                  mode === "login" ? "register" : "login"
                )
              }
              className="ml-1 font-semibold text-teal-600 hover:text-teal-700"
            >
              {mode === "login" ? "Register" : "Login"}
            </button>
          </p>

        </form>

      </div>
    </div>
  );
}

export default AuthModal;
