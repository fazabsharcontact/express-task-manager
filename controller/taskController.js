import { db } from "../config/db.js";
import { errorResponse, successResponse } from "../utils/response.js";

//GET tasks
export const getTasks = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM tasks WHERE user_id = ?",
            [req.userId]
        );

        return successResponse(res, "Tasks Fetched", rows);

    } catch (error) {
        return errorResponse(res, "Failed to fetch tasks")
    }
};

//CREATE task
export const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            status = "todo",
            priority = "medium",
            deadline
        } = req.body;

        // Validation
        if (!title) {
            return errorResponse(res, "Title is required", 400);
        }

        if (!["todo", "doing", "done"].includes(status)) {
            return errorResponse(res, "Invalid status", 400);
        }

        if (!["low", "medium", "high"].includes(priority)) {
            return errorResponse(res, "Invalid priority", 400);
        }

        await db.query(
            'INSERT INTO tasks (title, description, status, priority, deadline, user_id) VALUES (?, ?, ?, ?, ?, ?)',
            [title, description, status, priority, deadline, req.userId]
        );

        return successResponse(res, "Task created", {
            id: result.insertId
        }, 201);

    } catch (error) {
        return errorResponse(res, "Failed to create task");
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

        if (result.affectedRows === 0) {
            return errorResponse(res, "Task not found", 404);
        }

        return successResponse(res, "Task deleted");

    } catch (error) {
        return errorResponse(res, "Failed to delete task");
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

        if (result.affectedRows === 0) {
            return errorResponse(res, "Task not found", 404);
        }

        return successResponse(res, "Task updated");

    } catch (error) {
        return  errorResponse(res, "Failed to update task");
    }
};
