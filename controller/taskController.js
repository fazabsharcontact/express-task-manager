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

//CREATE task
export const createTask = async (req, res) => {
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

//DELETE task
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        await db.query(
            "DELETE FROM tasks WHERE id = ? AND user_id = ?",
            [id, req.userId]
        );

        res.json({
            message: "Task Deleted"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

//UPDATE task
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status, priority, deadline } = req.body;

        await db.query(
            "UPDATE tasks SET title=?, description=?, status=?, priority=?, deadline=? WHERE id=? AND user_id=?",
            [title, description, status, priority, deadline, id, req.userId]
        );

        res.json({
            message: "Task Updated"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
