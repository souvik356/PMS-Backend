import express from 'express'
import userAuth from '../middleware/auth.middleware.js'
import { createTaskController } from '../controller/task.controller.js'

const taskRouter = express.Router()

taskRouter.post('/:projectId/create-task',userAuth,createTaskController)

export default taskRouter