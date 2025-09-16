const Task=require('../models/Task');
const asyncWrapper=require('../middleware/async');

const GetAllTasks=asyncWrapper( async (req,res)=>{

        const tasks=await Task.find({});
        res.status(200).json({tasks});

})

const createTask=asyncWrapper( async (req,res)=>{

        const task=await Task.create(req.body);
        res.status(200).json(task);
   
})

const getTask=asyncWrapper(async (req,res)=>{
        const {id:taskId}=req.params;
        const task=await Task.findOne({_id:taskId});
        if(!task){
            return res.status(404).json({msg:`no task with id : ${taskId}`});
        }
        res.status(200).json({task});
})

const updateTask=asyncWrapper(async (req,res)=>{
    const {id:taskId}=req.params;
    const task=await Task.findOneAndUpdate({_id:taskId},req.body,{new:true,checkValidators:true});
    if(!task){
        return res.status(404).json({msg:`no task with id: ${taskId}`});
    }
    res.status(200).json({task});
})

const deleteTask=asyncWrapper(async (req,res)=>{
        const {id:taskId}=req.params;
        const task=await Task.findOneAndDelete({_id:taskId});
        if(!task){
            return res.status(404).json({msg:`no task with is: ${taskId}`});
        }
        res.status(200).json({task});

})

const putTask=asyncWrapper(async (req,res)=>{
    const {id:taskId}=req.params;
    const task=await Task.findOneAndUpdate({_id:taskId},req.body,{new:true,checkValidators:true,overWrite:true});
    if(!task){
        return res.status(404).json({msg:`no task with id: ${taskId}`});
    }
    res.status(200).json({task});
})

module.exports={GetAllTasks,createTask,getTask,updateTask,deleteTask,putTask};