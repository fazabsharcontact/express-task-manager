import express from "express";
import dotenv from "dotenv";
import { db } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Task Manager is Running..."
    });
});

const PORT = process.env.PORT || 3000;

app.get("/test-db", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1");
        res.json({
            message: "Database connected",
            rows
        });
    } catch (error) {
        res.status(500).json({
            message: "Database error",
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})

