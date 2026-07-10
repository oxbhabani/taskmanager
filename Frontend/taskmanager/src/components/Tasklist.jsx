import { useState, useEffect } from "react";
import API from "../services/api";

function Tasklist() {

    const [tasks, setTasks] = useState([]);


    const fetchTasks = async () => {

        const response = await API.get("/tasks");

        setTasks(response.data);
    };


    useEffect(() => {
        fetchTasks();
    }, []);


    const deleteTask = async (id) => {

        await API.delete(`/tasks/${id}`);

        fetchTasks();
    };


    return (
        <div>

            <h2>Task List</h2>

            {
                tasks.map((task) => (
                    <div key={task._id}>

                        {task.title}

                        <button onClick={() => deleteTask(task._id)}>
                            Delete
                        </button>

                    </div>
                ))
            }

        </div>
    );
}


export default Tasklist;