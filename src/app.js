const express = require('express');
const noteModel = require('./model/notes.model');
const app = express();
app.use(express.json());
app.get("/", (req , res)=>{
    res.send("Hello World");
})

app.post("/notes" ,async (req ,res)=>{
    const{title , description} = req.body;
    const note = await noteModel.create({
        title , description
    })
    res.status(201).json(
        {
message : "Note created successfully",
note
        })
})
app.get("/notes" , async (req , res)=>{
    const notes = await noteModel.find()
    res.status(200).json({
        message : "Notes retrieved successfully",
        notes
    })
})
app.delete("/notes/:index" , async (req , res)=>{
    const {id} = req.params;
    await noteModel.findByIdAndDelete(id);  
    res.status(200).json({
        message : "Note deleted successfully"
    })
})
app.put("/notes/:index" , async (req , res)=>{
    const {id} = req.params;
    const {title , description} = req.body;
    const note = await noteModel.findByIdAndUpdate(id ,{
        title , description
    } , {new : true})
    res.status(200).json({
        message : "Note updated successfully",
        note
    })
})
module.exports = app;