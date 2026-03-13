import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Axios from '../utility/Axios.js';

const AllTodos = () => {
    const [allTodos, setAllTodos] = useState([]);
    const nav = useNavigate();
    const [newTask, setNewTask] = useState({
        task: ""
    });

    useEffect(() => {
        async function loadTodos() {
            try {
                const res = await Axios.get("/todos/allTodos");
                setAllTodos(res.data.data);

            } catch (error) {
                console.log("Error in load todo data: ", error.message);
            }
        }
        loadTodos();
    }, []);

    async function deleteTodo(id) {
        try {
            const res = await Axios.delete(`/todos/deleteTodo/${id}`);
            setAllTodos(res.data.data);

        } catch (error) {
            console.log("error in delete Todo", error.message);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            if (!newTask.task.trim()) {
                alert("Task cannot be empty!");
                return;
            }

            const res = await Axios.post("/todos/addTodo", newTask);
            setAllTodos(res.data.data);
            setNewTask({
                task: ""
            });
        } catch (error) {
            console.log("Error in Add Task", error.message);
        }

    }

    function handleChange(e) {
        setNewTask({ ...newTask, [e.target.name]: e.target.value });
    }
    return (
        <div>
            <h1 className='text-center'>AllTodos</h1>
            <div className="container d-flex justify-content-center " >
                <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>

                    <h3 className="text-center mb-4">Add New Task</h3>


                    <form onSubmit={handleSubmit} method='post'>
                        <input
                            className="form-control"
                            value={newTask.task}
                            onChange={handleChange}
                            type="text"
                            name="task"
                            id="task"
                            placeholder='Enter Your Task here'
                            style={{ margin: "10px 0px" }} />

                        <button className='btn btn-success'>Add Task</button>

                    </form>
                </div>
            </div>

            <div className="container mt-4">
                <div className="row g-3">
                    {allTodos.map((val) => (
                        <div key={val._id} className="col-md-6 col-lg-4">
                            <div className="card shadow-sm p-3 h-100">
                                <div className="d-flex justify-content-between align-items-center flex-wrap">

                                    <div className="fw-semibold">
                                        {val.task}
                                    </div>

                                    <div className="d-flex gap-2">
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => deleteTodo(val._id)}
                                        >
                                            Delete
                                        </button>

                                        <button
                                            className="btn btn-sm btn-warning"
                                            onClick={() => nav(`/updateTodo/${val._id}`)}
                                        >
                                            Update
                                        </button>
                                    </div>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    )
}

export default AllTodos