const Task=require('../task/task');
const getTask=async(req,res)=>{
    const task1=await Task.find();
    res.json(task1)
};

const addTask=async(req,res)=>{
    const task2=await Task.create(req.body);
    res.status(201).json(task2);
};
const deleteTask=async(req,res)=>{
    const task3=await Task.findByIdAndDelete(req.params.id);
    res.json({
        message:'task deleted'
    })
};

module.exports={getTask,addTask,deleteTask};