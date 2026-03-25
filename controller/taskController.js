import { db } from "../config/db.js";

//GET tasks
export const getTasks = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM tasks WHERE user_id = ?",
            [req.userId]
        );

        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
};

//CREATE tasks
export const createTasks = async (req, res) => {
    try {
        const {
            title,
            description,
            status = 'todo',
            priority = 'medium',
            deadline
        } = req.body;

        if (!title) {
            res.status(400).json({
                message: "title wajib diisi!"
            });
        }

        await db.query(
            'INSERT INTO tasks (title, description, status, priority, deadline, user_id) VALUES (?, ?, ?, ?, ?, ?)',
            [title, description, status, priority, deadline, req.userId]
        );

        res.json({
            message: "Task Created Successfully"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

