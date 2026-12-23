import {userModel} from "../models/index.js";
import bcrypt from "bcryptjs";
import {generateToken} from "../utils/index.js";

export const signup = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Check whether the user already exists
        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(
            password,
            12
        );

        // Create new user
        const user = await userModel.create({
            name,
            email,
            password: hashedPassword
        });

        // Send response
        return res.status(201).json({
            success: true,

            message: "User registered successfully",

            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                timezone: user.timezone,
                preferences: user.preferences,
                isVerified: user.isVerified
            }
        });

    } catch (error) {

        // Handle simultaneous duplicate registrations
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        console.error("Signup error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Find user along with password
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email"
            });
        }

        // Compare entered password with hashed password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

        // Generate JWT
        // generateToken(user, res);

        // Send response
        return res.status(200).json({
            success: true,

            message: "Login successful",

            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                timezone: user.timezone,
                preferences: user.preferences,
                isVerified: user.isVerified
            }
        });

    } catch (error) {

        console.error("Login error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const logout = async (req, res) => {

    try {

        // Invalidate existing tokens
        await User.findByIdAndUpdate(
            req.user._id,
            {
                $inc: { tokenVersion: 1 }
            }
        );

        // Remove authentication cookie
        res.clearCookie("token", {
            httpOnly: true,

            secure: process.env.NODE_ENV === "production",

            sameSite: "lax",

            path: "/"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {

        console.error("Logout error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};