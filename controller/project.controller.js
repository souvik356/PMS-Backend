import { eq } from 'drizzle-orm'
import db from '../db/index.js'
import projectTable from '../model/project.model.js'

export const createProjectController = async (req,res) => {
    try {
        const loggedInUser = req.user
        const { title,description } = req.body

        if(!title || !description){
            return res.status(400).json({
                message:'Please fill required fields',
                error: true,
                success: false
            })
        }

        const projectCreated = await db.insert(projectTable).values({
            title,
            description,
            userId: loggedInUser.id
        }).returning()

        return res.status(201).json({
            message:'Project created successfully',
            project: projectCreated,
            success: true,
            error: false
        })
        
    } catch (error) {
        return res.status(500).json({
            message : error.message,
            success:false,
            error: true
        })
    }
}

export const getProjectController = async (req,res) => {
    try {
        const loggedInUser = req.user
        const projectList = await db.select().from(projectTable).where(eq(projectTable.userId,loggedInUser.id))

        return res.status(200).json({
            message:'Project list fetched successfully',
            projectList,
            success: true,
            error: false
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            error: true,
            success: false
        })
    }
}