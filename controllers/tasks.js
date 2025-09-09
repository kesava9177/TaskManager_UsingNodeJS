const Task=require('../models/Task');

const GetAllTasks=(req,res)=>{
    res.send('all items from the database');
}

const createTask=async (req,res)=>{
    const task=await Task.create(req.body);
    res.json(task);
}

const getTask=(req,res)=>{
    res.json(
        {id:req.params.id}
    );
}

const updateTask=(req,res)=>{
    res.send('update a task');
}

const deleteTask=(req,res)=>{
    res.send('delete a task');
}

module.exports={GetAllTasks,createTask,getTask,updateTask,deleteTask};