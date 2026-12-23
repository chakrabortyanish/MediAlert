import jwt from "jsonwebtoken";

const generateToken = (user, res) => {

    const token = jwt.sign(
        {
            userId: user._id,
            tokenVersion: user.tokenVersion
        },

        process.env.JWT_SECRET,

        {
            expiresIn: "1d",
            algorithm: "HS256"
        }
    );

    res.cookie("token", token, {
        httpOnly: true,

        secure: process.env.NODE_ENV === "production",

        sameSite: "lax",

        maxAge: 24 * 60 * 60 * 1000,

        path: "/"
    });
};

export default generateToken;