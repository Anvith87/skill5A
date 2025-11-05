import express from 'express';
import {connectDB} from "./config/db.js"
import {Student} from './models/student.js';
import dotenv from "dotenv"
const app=express()
dotenv.config();
const port=process.env.PORT
app.use(express.json());
connectDB() //function call
app.get('/',(req,res)=>{
    res.send("hello we are connecting mongodb with express js");
})
app.get('/students',async(req,res)=>{
    try{
    const students=await Student.find();
    res.status(200).json({students});
    }
    catch(error){
        res.status(404).json({error:error.message});
    }
})
app.post('/students',async(req,res)=>{
    try{
    const student=new Student(req.body);
    await student.save();
    res.status(201).json({message:"Student created succesfully",student});
    res.send("Student created successfully");
    }
    catch(error){
        res.status(400).json({error:error.message});
    }
})
app.put('/students/:name',async(req,res)=>{
    try{
        const Name=req.params.name;
        console.log(req)
        const student=await Student.findOneAndUpdate({name:Name},req.body,{new:true,runValidators:true});
        res.status(200).json({message:"Student updated successfully",student});
        if(!student){
            return res.status(404).json({message:"Student not found"});
        }
    }
    catch(error){
        return res.status(400).json({error:error.message});
    }
})
app.delete('/students/:name',async(req,res)=>{
    try{
        const Name=req.params.name;
        const student=await Student.findOneAndDelete({name:Name});
        if(!student){
            return res.status(404).json({message:"Student not found"});
        }
        return res.status(200).json({message:"Student deleted successfully",student});
    }
    catch(error){
        return res.status(400).json({error:error.message});
    }
})
app.listen(port,()=>{console.log(`server is running on http://localhost:${port}`)});