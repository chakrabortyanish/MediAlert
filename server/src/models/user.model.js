//! User information and preferences

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 3,
      maxlength: 255,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
    },

    tokenVersion: {
      type: Number,
      default: 0,
      required: true,
    },

    timezone: {
      type: String,
      default: "Asia/Kolkata",
    },

    preferences: {
      emailReminder: {
        type: Boolean,
        default: false,
      },

      inAppReminder: {
        type: Boolean,
        default: true,
      },

      reminderBefore: {
        type: Number,
        default: 10,
      },
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("User", userSchema);

//! Field	Responsibility
// tokenVersion -	Invalidates existing JWT sessions during logout
// timezone -	Required for future medication reminders
// preferences.emailReminder -	Enable or disable email notifications
// preferences.inAppReminder -	Enable or disable in-app notifications
// preferences.reminderBefore -	Minutes before a scheduled dose
// isEmailVerified -	Future email verification functionality
