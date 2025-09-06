import express from 'express'
import authRouter from './router/auth.router.js'
import projectRouter from './router/project.router.js'
import cookieParser from 'cookie-parser'
import taskRouter from './router/task.router.js'

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRouter)
app.use('/api/project',projectRouter)
app.use('/api/task',taskRouter)

app.listen(8000,()=>{
    console.log(`Server is connected to port 8000`);
})