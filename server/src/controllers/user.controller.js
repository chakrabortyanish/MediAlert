import User from "../models/user.model.js";

import bcrypt from "bcryptjs";

import generateToken from "../utils/generateToken.js";

export const getProfile = async (req, res) => {

    try {

        const user = req.user;

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",

            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                timezone: user.timezone,
                preferences: user.preferences,
                isVerified: user.isVerified,
                createdAt: user.createdAt
            }
        });

    } catch (error) {

        console.error("Get profile error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const updateProfile = async (req, res) => {

    try {

        const { name, email, timezone } = req.body;
console.log("Update profile request body:", req.user._id);
        const updateData = {};

        if (name !== undefined) {
            updateData.name = name;
        }

        if (email !== undefined) {
            updateData.email = email;
        }

        if (timezone !== undefined) {
            updateData.timezone = timezone;
        }


        const updatedUser = await User.findByIdAndUpdate(

            req.user._id,

            {
                $set: updateData
            },

            {
                returnDocument: "after",
                runValidators: true
            }

        );


        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        return res.status(200).json({
            success: true,

            message: "Profile updated successfully",

            user: {
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                timezone: updatedUser.timezone,
                preferences: updatedUser.preferences,
                isVerified: updatedUser.isVerified
            }
        });

    } catch (error) {

        console.error("Update profile error:", error.name);

        // Duplicate email
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists try another email"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error 100"
        });
    }
};

export const updatePreferences = async (req, res) => {

    try {

        const {
            emailReminder,
            inAppReminder,
            reminderBefore
        } = req.body;


        const updateData = {};


        if (emailReminder !== undefined) {
            updateData["preferences.emailReminder"] =
                emailReminder;
        }


        if (inAppReminder !== undefined) {
            updateData["preferences.inAppReminder"] =
                inAppReminder;
        }


        if (reminderBefore !== undefined) {
            updateData["preferences.reminderBefore"] =
                reminderBefore;
        }


        const updatedUser = await User.findByIdAndUpdate(

            req.user._id,

            {
                $set: updateData
            },

            {
                returnDocument: "after",
                runValidators: true
            }

        );


        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        return res.status(200).json({
            success: true,
            message: "Preferences updated successfully",
            preferences: updatedUser.preferences
        });

    } catch (error) {

        console.error("Preferences error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const changePassword = async (req, res) => {

    try {

        const {
            currentPassword,
            newPassword
        } = req.body;


        // Find user with password
        const user = await User.findById(req.user._id)
            .select("+password");


        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        // Verify current password
        const isPasswordCorrect = await bcrypt.compare(
            currentPassword,
            user.password
        );


        if (!isPasswordCorrect) {
            return res.status(400).json({
                success: false,
                message: "Current password is incorrect"
            });
        }


        // Hash new password
        const hashedPassword = await bcrypt.hash(
            newPassword,
            12
        );


        // Update password and invalidate previous tokens
        const updatedUser = await User.findOneAndUpdate(

            {
                _id: user._id,
                tokenVersion: req.user.tokenVersion,
                password: user.password
            },

            {
                $set: {
                    password: hashedPassword
                },

                $inc: {
                    tokenVersion: 1
                }
            },

            {
                returnDocument: "after",
                runValidators: true
            }
        );


        if (!updatedUser) {
            return res.status(409).json({
                success: false,
                message: "Session changed. Please login again"
            });
        }


        // Generate fresh JWT
        generateToken(updatedUser, res);


        return res.status(200).json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {

        console.error("Change password error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const deleteAccount = async (req, res) => {

    try {

        const { password } = req.body;


        // Find user with password
        const user = await User.findById(req.user._id)
            .select("+password");


        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        // Verify password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );


        if (!isPasswordCorrect) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password"
            });
        }


        // Delete authenticated user
        const deletedUser = await User.findOneAndDelete({
            _id: user._id,
            tokenVersion: req.user.tokenVersion,
            password: user.password
        });


        if (!deletedUser) {
            return res.status(409).json({
                success: false,
                message: "Session changed. Please login again"
            });
        }


        // Clear JWT cookie
        res.clearCookie("token", {

            httpOnly: true,

            secure: process.env.NODE_ENV === "production",

            sameSite: "lax",

            path: "/"
        });


        return res.status(200).json({
            success: true,
            message: "Account deleted successfully"
        });

    } catch (error) {

        console.error("Delete account error:", error.name);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};