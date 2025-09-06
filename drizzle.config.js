import 'dotenv/config'
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
    out: './drizzle',
    schema: './model/**/*.model.js',
    dialect: 'postgresql',
    dbCredentials:{
        url: process.env.DATA_BASE_URL
    }
})