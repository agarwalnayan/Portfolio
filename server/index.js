import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import {fileURLToPath} from 'url'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose'
import {Project,Message} from './models.js'

const dir=path.dirname(fileURLToPath(import.meta.url))
const seed=JSON.parse(fs.readFileSync(path.join(dir,'data/projects.json'),'utf8'))
const app=express()
app.use(helmet({contentSecurityPolicy:false}))
app.use(cors({origin:process.env.CLIENT_ORIGIN||true}))
app.use(express.json({limit:'10kb'}))
const db=()=>mongoose.connection.readyState===1

app.get('/api/health',(_q,r)=>r.json({ok:true,db:db()}))
// Projects come from MongoDB when connected and seeded, otherwise from the bundled JSON.
app.get('/api/projects',async(_q,r)=>{
  try{if(db()){const d=await Project.find().sort({order:1}).select('-_id -__v').lean();if(d.length)return r.json(d)}}catch{}
  r.json(seed)
})
app.post('/api/contact',rateLimit({windowMs:15*60*1000,limit:5,standardHeaders:true,legacyHeaders:false}),async(q,r)=>{
  const {name='',email='',message='',website=''}=q.body||{}
  if(website)return r.json({ok:true}) // honeypot
  const n=String(name).trim(),e=String(email).trim(),m=String(message).trim()
  if(!n||n.length>80||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)||m.length<5||m.length>2000)return r.status(400).json({error:'Please check the form fields.'})
  if(!db())return r.status(503).json({error:'Messages are offline right now. Please email me directly.'})
  await Message.create({name:n,email:e,message:m});r.json({ok:true})
})

const dist=path.join(dir,'../client/dist')
if(fs.existsSync(dist)){app.use(express.static(dist));app.get('*',(_q,r)=>r.sendFile(path.join(dist,'index.html')))}

const port=process.env.PORT||5000
if(process.env.MONGODB_URI)mongoose.connect(process.env.MONGODB_URI).then(()=>console.log('MongoDB connected')).catch(e=>console.warn('MongoDB unavailable:',e.message))
app.listen(port,()=>console.log(`API on :${port}`))
