import express from 'express'
import { createProjectController, getProjectController } from '../controller/project.controller.js'
import userAuth from '../middleware/auth.middleware.js'

const projectRouter = express.Router()

projectRouter.post('/create-project',userAuth,createProjectController)
projectRouter.get('/project-list',userAuth,getProjectController)

export default projectRouter
