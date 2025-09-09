const mongoose=require('mongoose');
const TasksSchema=new mongoose.Schema({name:String,completed:Boolean});
module.exports=mongoose.model('task',TasksSchema);
