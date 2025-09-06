import { eq } from "drizzle-orm";
import db from "../db/index.js";
import projectTable from "../model/project.model.js";
import taskTable from "../model/task.model.js";
import { available_priority, available_status } from "../utils/enum.js";

export const createTaskController = async (req, res) => {
  try {
    const loggedInUser = req.user;
    const { projectId } = req.params;

    const { title, description, status, priority, dueDate } = req.body;

    const isProjectBelongToLoggedInUser = await db
      .select()
      .from(projectTable)
      .where(eq(projectTable.id,projectId))
      .where(eq(projectTable.userId, loggedInUser.id));

    if (isProjectBelongToLoggedInUser.length === 0) {
      return res.status(400).json({
        message: "This project doesn't belong to you",
        success: false,
        error: true,
      });
    }

    if (!title || !description || !status || !priority || !dueDate) {
      return res.status(400).json({
        message: "Please fill the required fields",
        success: false,
        error: true,
      });
    }

    if (!available_status.includes(status)) {
      return res.status(400).json({
        message: "Invalid Status",
        success: false,
        error: true,
      });
    }

    if (!available_priority.includes(priority)) {
      return res.status(400).json({
        message: "Invalid priority",
        success: false,
        error: true,
      });
    }

    const createdTask = await db
      .insert(taskTable)
      .values({
        title,
        description,
        projectId,
        status,
        priority,
        dueDate,
      })
      .returning();

    return res.status(201).json({
      message: "Task created successfully",
      createdTask,
      success: true,
      error: false,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};
