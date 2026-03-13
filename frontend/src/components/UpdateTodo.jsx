import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Axios from '../utility/Axios.js';

const UpdateTodo = () => {
  const [allTodos, setAllTodos] = useState([]);
  const nav = useNavigate();
  const [newTask, setNewTask] = useState({
    task: ""
  });
  const { id } = useParams();

  useEffect(() => {
    async function loadTodos() {
      try {
        const res = await Axios.get(`/todos/updateTodo/${id}`);
        setNewTask(res.data.data);

      } catch (error) {
        console.log("Error in load todo data: ", error.message);
      }
    }
    loadTodos();
  }, [id]);


  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (!newTask.task.trim()) {
        alert("Task cannot be empty!");
        return;
      }

      const res = await Axios.put(`/todos/updateTodo/${id}`, newTask);
      console.log("Update: ",res);
      setNewTask({
        task: ""
      });
      nav("/");
    } catch (error) {
      console.log("Error in Add Task", error.message);
    }

  }

  function handleChange(e) {
    setNewTask({ ...newTask, [e.target.name]: e.target.value });
  }
  return (
    <div>
      <h1 className='text-center'>Update Todos</h1>
      <div className="container d-flex align-items-center justify-content-center" >
        <div className="card shadow p-5" style={{ width: "100%", maxWidth: "400px" }}>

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

            <button className='btn btn-success'>Update Task</button>

          </form>
        </div>
      </div>


    </div >
  )
}

export default UpdateTodo