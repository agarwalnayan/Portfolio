import mongoose from 'mongoose'
export const Project=mongoose.model('Project',new mongoose.Schema({},{strict:false}))
export const Message=mongoose.model('Message',new mongoose.Schema({name:String,email:String,message:String},{timestamps:true}))
