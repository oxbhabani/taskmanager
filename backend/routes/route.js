const express=require('express');

const router= express.Router();

const{getTask,addTask,deleteTask}=require('../controller/taskcontroller');
router.get('/',getTask);
router.post('/',addTask);
router.delete('/:id',deleteTask);


module.exports=router;