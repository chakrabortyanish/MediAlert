import express from "express";

import { rateLimit } from "express-rate-limit";

import {
  getProfile,
  updateProfile,
  updatePreferences,
  changePassword,
  deleteAccount,
} from "../controllers/index.js";

import { protect } from "../middleware/index.js";

import { validate } from "../validators/index.js";

import {
  updatePreferencesSchema,
  changePasswordSchema,
  updateProfileSchema,
  deleteAccountSchema,
} from "../validators/index.js";

const router = express.Router();

// Protect all user routes
router.use(protect);

// Limit sensitive account operations
const accountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 10,

  standardHeaders: true,

  legacyHeaders: false,

  keyGenerator: (req) => req.user._id.toString(),

  message: {
    success: false,
    message: "Too many attempts. Please try again later",
  },
});

// Get profile
router.get("/profile", getProfile);

// Update profile
router.patch("/profile", validate(updateProfileSchema), updateProfile);

// Update preferences
router.patch(
  "/preferences",
  validate(updatePreferencesSchema),
  updatePreferences,
);

// Change password
router.patch(
  "/password",
  accountLimiter,
  validate(changePasswordSchema),
  changePassword,
);

// Delete account
router.delete(
  "/account",
  accountLimiter,
  validate(deleteAccountSchema),
  deleteAccount,
);

export default router;
