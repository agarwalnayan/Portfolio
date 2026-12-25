import 'dotenv/config'
import fs from 'fs'
import mongoose from 'mongoose'
import {Project} from './models.js'
await mongoose.connect(process.env.MONGODB_URI)
const data=JSON.parse(fs.readFileSync(new URL('./data/projects.json',import.meta.url)))
await Project.deleteMany({});await Project.insertMany(data)
console.log(`Seeded ${data.length} projects`);await mongoose.disconnect()
