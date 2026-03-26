import { db } from "../config/db.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { successResponse, errorResponse } from "../utils/response.js";

export const register = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return errorResponse(res, "Username dan Password wajib diisi!", 400);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            "INSERT INTO users (username, password) VALUES (?, ?)",
            [username, hashedPassword]
        );

        return successResponse(res, "Register Successfully");

    } catch (error) {
        return errorResponse(res, "Failed to register user");
    }
};

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        if(!username || ! password) {
            return successResponse(res, "Username dan Password wajib diisi!", 400);
        }

        const [rows] = await db.query(
            "SELECT * FROM users WHERE username = ?",
            [username]
        );

        if (rows.length === 0) {
            return successResponse(res, "User not found", 404);
        }

        const user = rows[0];

        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return errorResponse(res, "Wrong password", 400);
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        return successResponse(res, "Login success", { token });

    } catch (error) {
        return errorResponse(res, "Failed to Login");
    }
};
