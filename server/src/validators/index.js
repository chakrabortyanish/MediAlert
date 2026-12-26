import { signupSchema, loginSchema, validate } from "./auth.validator.js";

import {
  updatePreferencesSchema,
  changePasswordSchema,
  updateProfileSchema,
  deleteAccountSchema,
} from "./user.validator.js";

export {
  signupSchema,
  loginSchema,
  validate,

  updatePreferencesSchema,
  changePasswordSchema,
  updateProfileSchema,
  deleteAccountSchema,
};
