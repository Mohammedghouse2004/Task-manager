import User from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import { errorHandler } from "../utils/error.js";
import jwt from "jsonwebtoken";

// =======================
// SIGN UP
// =======================
export const signup = async(req, res, next) => {
    try {
        const {
            name,
            email,
            password,
            profileImageUrl,
            adminJoinCode,
        } = req.body;

        // Validation
        if (!name ||
            !email ||
            !password ||
            name === "" ||
            email === "" ||
            password === ""
        ) {
            return next(errorHandler(400, "All fields are required"));
        }

        // Check existing user
        const isAlreadyExist = await User.findOne({ email });

        if (isAlreadyExist) {
            return next(errorHandler(400, "User already exists"));
        }

        // Default role
        let role = "user";

        // Admin role check
        if (
            adminJoinCode &&
            adminJoinCode === process.env.ADMIN_JOIN_CODE
        ) {
            role = "admin";
        }

        // Hash password
        const hashedPassword = bcryptjs.hashSync(password, 10);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            profileImageUrl,
            role,
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: "Signup successful",
        });
    } catch (error) {
        console.log("SIGNUP ERROR:", error);
        next(error);
    }
};

// =======================
// SIGN IN
// =======================
export const signin = async(req, res, next) => {
    try {
        console.log("SIGNIN API HIT");
        console.log(req.body);

        const { email, password } = req.body;

        // Validation
        if (!email ||
            !password ||
            email === "" ||
            password === ""
        ) {
            return next(errorHandler(400, "All fields are required"));
        }

        // Find user
        const validUser = await User.findOne({ email });

        if (!validUser) {
            return next(errorHandler(404, "User not found"));
        }

        // Compare password
        const validPassword = bcryptjs.compareSync(
            password,
            validUser.password
        );

        if (!validPassword) {
            return next(errorHandler(400, "Wrong credentials"));
        }

        // Generate token
        const token = jwt.sign({
                id: validUser._id,
                role: validUser.role,
            },
            process.env.JWT_SECRET, {
                expiresIn: "7d",
            }
        );

        // Remove password from response
        const { password: pass, ...rest } = validUser._doc;

        console.log("LOGIN SUCCESS");

        // Send response
        res
            .status(200)
            .cookie("access_token", token, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
            })
            .json(rest);

    } catch (error) {
        console.log("SIGNIN ERROR:", error);
        next(error);
    }
};

// =======================
// USER PROFILE
// =======================
export const userProfile = async(req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return next(errorHandler(404, "User not found"));
        }

        const { password: pass, ...rest } = user._doc;

        res.status(200).json(rest);

    } catch (error) {
        console.log("PROFILE ERROR:", error);
        next(error);
    }
};

// =======================
// UPDATE PROFILE
// =======================
export const updateUserProfile = async(req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return next(errorHandler(404, "User not found"));
        }

        // Update fields
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;

        // Update password if provided
        if (req.body.password) {
            user.password = bcryptjs.hashSync(req.body.password, 10);
        }

        // Update profile image
        if (req.body.profileImageUrl) {
            user.profileImageUrl = req.body.profileImageUrl;
        }

        // Save updated user
        await user.save();

        const { password: pass, ...rest } = user._doc;

        res.status(200).json(rest);

    } catch (error) {
        console.log("UPDATE PROFILE ERROR:", error);
        next(error);
    }
};

// =======================
// UPLOAD IMAGE
// =======================
export const uploadImage = async(req, res, next) => {
    try {
        if (!req.file) {
            return next(errorHandler(400, "No file uploaded"));
        }

        const imageUrl = `${req.protocol}://${req.get(
      "host"
    )}/uploads/${req.file.filename}`;

        res.status(200).json({
            success: true,
            imageUrl,
        });

    } catch (error) {
        console.log("UPLOAD IMAGE ERROR:", error);
        next(error);
    }
};

// =======================
// SIGN OUT
// =======================
export const signout = async(req, res, next) => {
    try {
        res
            .clearCookie("access_token")
            .status(200)
            .json({
                success: true,
                message: "User logged out successfully",
            });

    } catch (error) {
        console.log("SIGNOUT ERROR:", error);
        next(error);
    }
};