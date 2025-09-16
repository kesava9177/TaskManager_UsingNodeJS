const express=require('express');
const router=express.Router();

const {GetAllTasks,createTask,getTask,updateTask,deleteTask,putTask}=require('../controllers/tasks');

router.route('/').get(GetAllTasks).post(createTask);
router.route('/:id').get(getTask).patch(updateTask).delete(deleteTask).put(putTask);
module.exports=router;