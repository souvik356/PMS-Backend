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
      .where(eq(projectTable.id, projectId))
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

export const getTaskController = async (req, res) => {
  try {
    const loggedInUser = req.user;
    const { projectId } = req.params;

    const taskList = await db
      .select()
      .from(taskTable)
      .where(eq(taskTable.projectId, projectId));

    return res.status(200).json({
      message: "Task fetched successfull",
      taskList,
      success: true,
      error: false,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      error: true,
      success: false,
    });
  }
};

export const updateTaskController = async (req, res) => {
  try {
    const loggedInUser = req.user;
    const { title, description, status, priority, dueDate } = req.body;
    const { taskId } = req.params;

    const task = await db
      .select()
      .from(taskTable)
      .where(eq(taskTable.id, taskId));
    if (task.length === 0) {
      return res.status(404).json({
        message: "Task is not valid",
        success: false,
        error: true,
      });
    }

    const taskDetail = task[0];

    const updatedTask = await db
      .update(taskTable)
      .set({
        title: title ?? taskDetail.title,
        description: description ?? taskDetail.description,
        status: status ?? taskDetail.status,
        priority: priority ?? taskDetail.priority,
        dueDate: dueDate ?? taskDetail.dueDate,
      })
      .where(eq(taskTable.id, taskId))
      .returning();

    return res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask[0],
      success: true,
      error: false,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      error: true,
      success: false,
    });
  }
};

export const deleteTaskController = async (req, res) => {
  try {
    const loggedInUser = req.user;
    const { taskId } = req.params;
    console.log(taskId);
    

    const task = await db
      .select()
      .from(taskTable)
      .where(eq(taskTable.id, taskId));

    if (task.length === 0) {
      return res.status(404).json({
        message: "Task is not valid",
        success: false,
        error: true,
      });
    }

    // console.log(task);
    
    const project = await db
      .select()
      .from(projectTable)
      .where(eq(projectTable.id, task[0].projectId));

    if (project.length === 0 || project[0].userId != loggedInUser.id) {
      return res.status(404).json({
        message: "You are not authorised to delete the task",
        success: false,
        error: true,
      });
    }

    await db.delete(taskTable).where(eq(taskTable.id, taskId));

    return res.status(200).json({
      message: "Task deleted successfully",
      success: true,
      error: false,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      error: true,
      success: false,
    });
  }
};
