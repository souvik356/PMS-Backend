import express from 'express'
import userAuth from '../middleware/auth.middleware.js'
import { createTaskController, deleteTaskController, getTaskController, updateTaskController } from '../controller/task.controller.js'

const taskRouter = express.Router()

taskRouter.post('/:projectId/create-task',userAuth,createTaskController)
taskRouter.get('/:projectId/get-task',userAuth,getTaskController)
taskRouter.put('/:taskId/update-task',userAuth,updateTaskController)
taskRouter.delete('/:taskId/delete-task',userAuth,deleteTaskController)

export default taskRouter