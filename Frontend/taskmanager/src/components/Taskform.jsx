import API from '../services/api';
import {useState} from 'react'
 function Taskform(){

const[title,setTitle]=useState('');

const addTask=async (req,res)=>{
    await API.post('/task',{title});
    window.location.reload;
}

    return(
<>
<input value={title} 
onChange={(e)=>setTitle(e.target.value)}
placeholder='Enter task'/>
 <button onClick={addTask}></button>
</>

    )
 }


 export default Taskform;