import { z } from "zod";

export const signupSchema = z.object({

    name: z.string()
        .trim()
        .min(3, "Name must contain at least 3 characters")
        .max(255, "Name is too long"),

    email: z.string()
        .trim()
        .toLowerCase()
        .email("Invalid email address"),

    password: z.string()
        .min(6, "Password must contain at least 6 characters")
        .refine(
            (value) => Buffer.byteLength(value, "utf8") <= 72,
            "Password is too long"
        ),

    confirmPassword: z.string()

}).refine(
    (data) => data.password === data.confirmPassword,
    {
        message: "Passwords do not match",
        path: ["confirmPassword"]
    }
);


export const loginSchema = z.object({

    email: z.string()
        .trim()
        .toLowerCase()
        .email("Invalid email address"),

    password: z.string()
        .min(6, "Password must contain at least 6 characters")
        .refine(
            (value) => Buffer.byteLength(value, "utf8") <= 72,
            "Password is too long"
        )
});


export const validate = (schema) => {
    return (req, res, next) => {

        const result = schema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: result.error.issues[0].message
            });
        }

        req.body = result.data;

        next();
    };
};