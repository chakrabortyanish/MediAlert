import { z } from "zod";

// Update profile validation
export const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must contain at least 3 characters")
      .max(255, "Name is too long")
      .optional(),

    email: z.string().trim().toLowerCase().email("Invalid email address").optional(),

    timezone: z
      .string()
      .trim()
    //   .refine((value) => {
    //     try {
    //       new Intl.DateTimeFormat("en-US", {
    //         timeZone: value,
    //       });

    //       return true;
    //     } catch {
    //       return false;
    //     }
    //   }, "Invalid timezone")
      .optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

// Update reminder preferences validation
export const updatePreferencesSchema = z
  .object({
    emailReminder: z.boolean().optional(),

    inAppReminder: z.boolean().optional(),

    reminderBefore: z
      .number()
      .int()
      .min(0, "Minimum reminder time is 0 minutes")
      .max(60, "Maximum reminder time is 60 minutes")
      .optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one preference",
  });

// Change password validation
export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(6, "Password must contain at least 6 characters")
      .refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Password is too long",
      ),

    newPassword: z
      .string()
      .min(6, "Password must contain at least 6 characters")
      .refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Password is too long",
      ),

    confirmPassword: z.string(),
  })
  .strict()
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  });

// Delete account validation
export const deleteAccountSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    password: z
      .string()
      .min(6, "Password must contain at least 6 characters")
      .refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Password is too long",
      ),
  })
  .strict();
