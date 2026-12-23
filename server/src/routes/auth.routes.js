import express from "express";

import {
    signup,
    login,
    logout,
    // getCurrentUser
} from "../controllers/index.js";

// import {
//     signupSchema,
//     loginSchema,
//     validate
// } from "../validations/index.js";

// import {
//     protect
// } from "../middlewares/index.js";

import { rateLimit } from "express-rate-limit";

const router = express.Router();


// Authentication request limiter
const authLimiter = rateLimit({

    windowMs: 15 * 60 * 1000,

    limit: 20,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many attempts. Please try again later"
    }
});


// Signup
router.post(
    "/signup",
    // authLimiter,
    // validate(signupSchema),
    signup
);


// Login
router.post(
    "/login",
    // authLimiter,
    // validate(loginSchema),
    login
);


// Get current user
// router.get(
//     "/me",
//     // protect,
//     getCurrentUser
// );


// Logout
// router.post(
//     "/logout",
//     protect,
//     logout
// );


export default router;